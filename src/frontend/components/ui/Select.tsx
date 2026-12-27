import { useState, useEffect, useId, useLayoutEffect, useRef } from 'react';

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
}

const MENU_MAX_HEIGHT = 256;
/** Below this, a menu opening downward moves up rather than shrink further */
const MENU_MIN_HEIGHT = 200;
const MENU_GAP = 4;
const SCREEN_MARGIN = 8;

interface MenuPosition {
  top?: number;
  bottom?: number;
  left: number;
  width: number;
  maxHeight: number;
}

/**
 * Place the menu next to its button, inside the part of the page that is
 * visible. On phones the on-screen keyboard shrinks that part while the page
 * itself keeps its size, so the button's position alone isn't enough.
 */
function getMenuPosition(
  button: HTMLElement,
  openUpward: boolean
): MenuPosition {
  const rect = button.getBoundingClientRect();
  const pageHeight = document.documentElement.clientHeight;
  const viewport = window.visualViewport;
  const visibleTop = (viewport?.offsetTop ?? 0) + SCREEN_MARGIN;
  const visibleBottom =
    (viewport ? viewport.offsetTop + viewport.height : pageHeight) -
    SCREEN_MARGIN;
  const horizontal = { left: rect.left, width: rect.width };

  if (openUpward) {
    // Anchored by its bottom edge, so a shorter list stays next to the button
    const bottomEdge = Math.min(rect.top - MENU_GAP, visibleBottom);
    return {
      ...horizontal,
      bottom: pageHeight - bottomEdge,
      maxHeight: Math.min(MENU_MAX_HEIGHT, bottomEdge - visibleTop),
    };
  }

  const top = Math.min(
    rect.bottom + MENU_GAP,
    Math.max(visibleTop, visibleBottom - MENU_MIN_HEIGHT)
  );
  return {
    ...horizontal,
    top,
    maxHeight: Math.min(MENU_MAX_HEIGHT, visibleBottom - top),
  };
}

/** Lowercase, and ignore hyphens so "gpt4.1" finds "GPT-4.1" */
const normalize = (text: string) => text.toLowerCase().replace(/[-_]/g, '');

/** True when every word of the query appears in the text, in any order */
function matchesQuery(text: string, query: string): boolean {
  const haystack = normalize(text);
  return normalize(query)
    .split(/\s+/)
    .every(word => haystack.includes(word));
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
}: SelectProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [position, setPosition] = useState<MenuPosition | null>(null);
  const [query, setQuery] = useState('');
  // Row the arrow keys are on, or -1 when none
  const [activeIndex, setActiveIndex] = useState(-1);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const listId = useId();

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

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node) &&
        buttonRef.current &&
        !buttonRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      return () =>
        document.removeEventListener('mousedown', handleClickOutside);
    }
  }, [isOpen]);

  // Position the menu when it opens, and again when the visible area changes
  useLayoutEffect(() => {
    if (!isOpen) return;

    const updatePosition = () => {
      if (buttonRef.current) {
        setPosition(getMenuPosition(buttonRef.current, openUpward));
      }
    };
    updatePosition();

    const viewport = window.visualViewport;
    window.addEventListener('resize', updatePosition);
    viewport?.addEventListener('resize', updatePosition);
    viewport?.addEventListener('scroll', updatePosition);
    return () => {
      window.removeEventListener('resize', updatePosition);
      viewport?.removeEventListener('resize', updatePosition);
      viewport?.removeEventListener('scroll', updatePosition);
    };
  }, [isOpen, openUpward]);

  // Let people type right away. Not on touch screens, where focusing the search
  // box would open the keyboard over the list.
  useEffect(() => {
    if (isOpen && window.matchMedia('(pointer: fine)').matches) {
      searchRef.current?.focus({ preventScroll: true });
    }
  }, [isOpen]);

  useEffect(() => {
    if (activeIndex >= 0) {
      listRef.current?.children[activeIndex]?.scrollIntoView({
        block: 'nearest',
      });
    }
  }, [activeIndex]);

  const toggleOpen = () => {
    if (disabled) return;
    setQuery('');
    setActiveIndex(-1);
    setIsOpen(!isOpen);
  };

  const closeAndRefocus = () => {
    setIsOpen(false);
    buttonRef.current?.focus({ preventScroll: true });
  };

  const handleSelect = (value: string | null) => {
    onChange(value);
    closeAndRefocus();
  };

  const handleSearchChange = (value: string) => {
    setQuery(value);
    // Enter picks the first match
    setActiveIndex(value.trim() ? 0 : -1);
    listRef.current?.scrollTo({ top: 0 });
  };

  const handleSearchKeyDown = (e: React.KeyboardEvent) => {
    // Enter and the arrows belong to the input method while it is composing
    if (e.nativeEvent.isComposing) return;

    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      if (rows.length === 0) return;
      const from =
        activeIndex >= 0 ? activeIndex : rows.findIndex(row => row.isSelected);
      const next = from + (e.key === 'ArrowDown' ? 1 : -1);
      setActiveIndex(Math.max(0, Math.min(rows.length - 1, next)));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      const row = rows[activeIndex];
      if (row) handleSelect(row.value);
    } else if (e.key === 'Escape') {
      e.preventDefault();
      closeAndRefocus();
    } else if (e.key === 'Tab') {
      setIsOpen(false);
    }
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
        className="w-full px-3 py-2 bg-surface border border-border rounded-lg text-text text-left focus:outline-none focus:ring-2 focus:ring-primary flex items-center justify-between disabled:opacity-50 disabled:cursor-not-allowed"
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

      {isOpen && !disabled && (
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
            <div
              className={`shrink-0 p-2 border-border ${
                openUpward ? 'border-t' : 'border-b'
              }`}
            >
              {/* 16px text on phones: iOS zooms the page into anything smaller */}
              <input
                ref={searchRef}
                type="text"
                role="combobox"
                aria-label={searchPlaceholder}
                aria-expanded
                aria-autocomplete="list"
                aria-controls={listId}
                aria-activedescendant={
                  rows[activeIndex] ? `${listId}-${activeIndex}` : undefined
                }
                placeholder={searchPlaceholder}
                value={query}
                onChange={e => handleSearchChange(e.target.value)}
                onKeyDown={handleSearchKeyDown}
                autoComplete="off"
                autoCapitalize="none"
                autoCorrect="off"
                spellCheck={false}
                className="w-full px-3 py-1.5 text-base sm:text-sm bg-surface-secondary border border-border rounded text-text placeholder-text-muted focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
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
