import { MenuSearchInput } from './MenuSearchInput';
import { matchesQuery, useSearchMenu } from './useSearchMenu';

interface SelectOption {
  id: string;
  name: string;
  /** Text the search box matches against (defaults to `name`) */
  searchText?: string;
}

interface SelectProps {
  options: SelectOption[];
  selected: string | null;
  onChange: (selected: string | null) => void;
  placeholder?: string;
  emptyText?: string;
  emptyValue?: string | null;
  openUpward?: boolean;
  disabled?: boolean;
  /** Show a search box in the open menu that narrows the list */
  searchable?: boolean;
  searchPlaceholder?: string;
  noResultsText?: string;
  /** Background of the closed menu, to match the fields next to it */
  buttonBackground?: string;
}

export function Select({
  options,
  selected,
  onChange,
  placeholder = 'Select item',
  emptyText = 'Default',
  emptyValue = null,
  openUpward = false,
  disabled = false,
  searchable = false,
  searchPlaceholder = 'Search...',
  noResultsText = 'No matches',
  buttonBackground = 'bg-surface',
}: SelectProps) {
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
  } = useSearchMenu({ openUpward, disabled });

  const rows = [
    {
      value: emptyValue,
      name: emptyText,
      searchText: emptyText,
      isSelected: !selected,
    },
    ...options.map(option => ({
      value: option.id as string | null,
      name: option.name,
      searchText: option.searchText ?? option.name,
      isSelected: selected === option.id,
    })),
  ].filter(row => matchesQuery(row.searchText, query));

  const handleSelect = (value: string | null) => {
    onChange(value);
    closeAndRefocus();
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Tab' && !e.nativeEvent.isComposing) close();
    handleSearchKeyDown(e, {
      count: rows.length,
      startIndex: rows.findIndex(row => row.isSelected),
      onPick: index => handleSelect(rows[index]!.value),
    });
  };

  const getSelectedName = () => {
    if (!selected) return emptyText;
    return options.find(o => o.id === selected)?.name || emptyText;
  };

  return (
    <div className="relative">
      <button
        ref={buttonRef}
        type="button"
        onClick={toggleOpen}
        disabled={disabled}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        className={`w-full px-3 py-2 ${buttonBackground} border border-border rounded-lg text-text text-left focus:outline-none focus:ring-2 focus:ring-primary flex items-center justify-between disabled:opacity-50 disabled:cursor-not-allowed`}
      >
        <span className="truncate">{getSelectedName()}</span>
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
          // Opening upward, the search box sits at the bottom, by the button,
          // so it stays put while the list above it gets shorter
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
              onKeyDown={handleKeyDown}
              openUpward={openUpward}
            />
          )}
          <div
            ref={listRef}
            id={listId}
            role="listbox"
            className="p-1 flex-1 min-h-0 overflow-y-auto"
          >
            {rows.map((row, index) => (
              <button
                key={row.value ?? ''}
                id={`${listId}-${index}`}
                type="button"
                role="option"
                aria-selected={row.isSelected}
                tabIndex={searchable ? -1 : undefined}
                onClick={() => handleSelect(row.value)}
                className={`w-full text-left px-3 py-2 hover:bg-surface-secondary rounded transition-colors ${
                  row.isSelected ? 'bg-surface-secondary' : ''
                } ${index === activeIndex ? 'ring-2 ring-inset ring-primary' : ''}`}
              >
                <span className="text-sm text-text">{row.name}</span>
              </button>
            ))}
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
