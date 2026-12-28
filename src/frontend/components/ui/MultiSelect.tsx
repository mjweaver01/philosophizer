import { MenuSearchInput } from './MenuSearchInput';
import { matchesQuery, useSearchMenu } from './useSearchMenu';

interface MultiSelectOption {
  id: string;
  name: string;
}

interface MultiSelectProps {
  options: MultiSelectOption[];
  selected: string[];
  onChange: (selected: string[]) => void;
  placeholder?: string;
  emptyText?: string;
  showSelectAll?: boolean;
  openUpward?: boolean;
  /** Show a search box in the open menu that narrows the list */
  searchable?: boolean;
  searchPlaceholder?: string;
  noResultsText?: string;
}

export function MultiSelect({
  options,
  selected,
  onChange,
  placeholder = 'Select items',
  emptyText = 'All items',
  showSelectAll = true,
  openUpward = false,
  searchable = false,
  searchPlaceholder = 'Search...',
  noResultsText = 'No matches',
}: MultiSelectProps) {
  const {
    isOpen,
    position,
    query,
    activeIndex,
    dropdownRef,
    buttonRef,
    searchRef,
    listRef,
    listId,
    toggleOpen,
    close,
    closeAndRefocus,
    handleSearchChange,
    handleSearchKeyDown,
  } = useSearchMenu({ openUpward, maxHeight: 320, minHeight: 260 });

  const rows = options.filter(option => matchesQuery(option.name, query));
  const isFiltered = query.trim() !== '';

  const toggleOption = (id: string) => {
    if (selected.includes(id)) {
      onChange(selected.filter(p => p !== id));
    } else {
      onChange([...selected, id]);
    }
  };

  // While searching, these two act on the matches and leave the rest alone
  const selectAll = () => {
    const kept = isFiltered ? selected : [];
    const added = rows.map(p => p.id).filter(id => !kept.includes(id));
    onChange([...kept, ...added]);
  };

  const clearAll = () => {
    onChange(
      isFiltered ? selected.filter(id => !rows.some(p => p.id === id)) : []
    );
  };

  const getSelectedNames = () => {
    if (selected.length === 0) return emptyText;
    if (selected.length === 1) {
      return options.find(p => p.id === selected[0])?.name || '';
    }
    return `${selected.length} ${placeholder.toLowerCase()} selected`;
  };

  const handleMenuBlur = (e: React.FocusEvent) => {
    const next = e.relatedTarget as Node | null;
    if (
      next &&
      !dropdownRef.current?.contains(next) &&
      !buttonRef.current?.contains(next)
    ) {
      close();
    }
  };

  const handleMenuKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape' && !e.defaultPrevented) {
      e.preventDefault();
      closeAndRefocus();
    }
  };

  return (
    <div className="relative">
      <button
        ref={buttonRef}
        type="button"
        onClick={toggleOpen}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        className="w-full px-3 py-2 bg-surface border border-border rounded-lg text-text text-left focus:outline-none focus:ring-2 focus:ring-primary flex items-center justify-between"
      >
        <span className="truncate">{getSelectedNames()}</span>
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          className={`transition-transform shrink-0 ml-2 ${isOpen ? 'rotate-180' : ''}`}
        >
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </button>

      {isOpen && (
        <div
          ref={dropdownRef}
          onBlur={handleMenuBlur}
          onKeyDown={handleMenuKeyDown}
          className={`fixed z-50 bg-surface border border-border rounded-lg shadow-lg overflow-hidden flex ${
            openUpward ? 'flex-col-reverse' : 'flex-col'
          }`}
          style={position ?? { visibility: 'hidden' }}
        >
          {searchable && (
            <MenuSearchInput
              inputRef={searchRef}
              listId={listId}
              activeRowId={
                rows[activeIndex] ? `${listId}-${activeIndex}` : undefined
              }
              placeholder={searchPlaceholder}
              value={query}
              onChange={handleSearchChange}
              onKeyDown={e =>
                handleSearchKeyDown(e, {
                  count: rows.length,
                  startIndex: -1,
                  onPick: index => toggleOption(rows[index]!.id),
                })
              }
              openUpward={openUpward}
            />
          )}
          {showSelectAll && (
            <div
              className={`shrink-0 border-border p-2 flex gap-2 ${
                openUpward ? 'border-t' : 'border-b'
              }`}
            >
              <button
                type="button"
                onClick={selectAll}
                disabled={rows.length === 0}
                className="flex-1 px-2 py-1 text-xs bg-surface-secondary hover:bg-surface border border-border rounded text-text transition-colors disabled:opacity-50"
              >
                {isFiltered ? 'Select Matches' : 'Select All'}
              </button>
              <button
                type="button"
                onClick={clearAll}
                disabled={rows.length === 0}
                className="flex-1 px-2 py-1 text-xs bg-surface-secondary hover:bg-surface border border-border rounded text-text transition-colors disabled:opacity-50"
              >
                {isFiltered ? 'Clear Matches' : 'Clear All'}
              </button>
            </div>
          )}
          <div
            ref={listRef}
            id={listId}
            role="listbox"
            aria-multiselectable
            // The arrow keys reach the rows from the search box, so Tab skips
            // the list instead of stopping at every row
            tabIndex={searchable ? -1 : undefined}
            className="p-1 flex-1 min-h-0 overflow-y-auto"
          >
            {rows.map((option, index) => {
              const isSelected = selected.includes(option.id);
              return (
                <button
                  key={option.id}
                  id={`${listId}-${index}`}
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  tabIndex={searchable ? -1 : undefined}
                  // Keep focus in the search box, so typing can go on
                  onMouseDown={e => e.preventDefault()}
                  onClick={() => toggleOption(option.id)}
                  className={`w-full text-left flex items-center gap-2 px-3 py-2 hover:bg-surface-secondary rounded cursor-pointer transition-colors ${
                    index === activeIndex
                      ? 'ring-2 ring-inset ring-primary'
                      : ''
                  }`}
                >
                  {/* Shows the state only: the row itself is the control */}
                  <input
                    type="checkbox"
                    checked={isSelected}
                    readOnly
                    tabIndex={-1}
                    aria-hidden
                    className="w-4 h-4 rounded border-border text-primary pointer-events-none"
                  />
                  <span className="text-sm text-text">{option.name}</span>
                </button>
              );
            })}
            {rows.length === 0 && (
              <p className="px-3 py-2 text-sm text-text-muted">
                {noResultsText}
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
