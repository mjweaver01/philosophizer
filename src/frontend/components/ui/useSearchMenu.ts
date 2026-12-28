import { useState, useEffect, useId, useLayoutEffect, useRef } from 'react';

const MENU_GAP = 4;
const SCREEN_MARGIN = 8;

interface MenuPosition {
  top?: number;
  bottom?: number;
  left: number;
  width: number;
  maxHeight: number;
}

interface SearchMenuOptions {
  openUpward?: boolean;
  disabled?: boolean;
  maxHeight?: number;
  /** Below this, a menu opening downward moves up rather than shrink further */
  minHeight?: number;
}

/** What the arrow keys and Enter act on */
interface MenuRows {
  count: number;
  /** Row the arrow keys start from when none is active, or -1 */
  startIndex: number;
  onPick: (index: number) => void;
}

/**
 * Place the menu next to its button, inside the part of the page that is
 * visible. On phones the on-screen keyboard shrinks that part while the page
 * itself keeps its size, so the button's position alone isn't enough.
 */
function getMenuPosition(
  button: HTMLElement,
  openUpward: boolean,
  menuMaxHeight: number,
  menuMinHeight: number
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
      maxHeight: Math.min(menuMaxHeight, bottomEdge - visibleTop),
    };
  }

  const top = Math.min(
    rect.bottom + MENU_GAP,
    Math.max(visibleTop, visibleBottom - menuMinHeight)
  );
  return {
    ...horizontal,
    top,
    maxHeight: Math.min(menuMaxHeight, visibleBottom - top),
  };
}

/** Lowercase, and ignore hyphens and accents: "gpt4.1" finds "GPT-4.1" */
const normalize = (text: string) =>
  text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[-_\u0300-\u036f]/g, '')
    .replace(/ø/g, 'o');

/** True when every word of the query appears in the text, in any order */
export function matchesQuery(text: string, query: string): boolean {
  const haystack = normalize(text);
  return normalize(query)
    .split(/\s+/)
    .every(word => haystack.includes(word));
}

/**
 * Shared behavior of the dropdown menus with a search box: opening and closing,
 * placement, and moving through the rows from the keyboard.
 */
export function useSearchMenu({
  openUpward = false,
  disabled = false,
  maxHeight = 256,
  minHeight = 200,
}: SearchMenuOptions) {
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
        setPosition(
          getMenuPosition(buttonRef.current, openUpward, maxHeight, minHeight)
        );
      }
    };
    // Follow the button when the page scrolls, but not when the list does
    const handleScroll = (event: Event) => {
      if (!dropdownRef.current?.contains(event.target as Node)) {
        updatePosition();
      }
    };
    updatePosition();

    const viewport = window.visualViewport;
    window.addEventListener('resize', updatePosition);
    document.addEventListener('scroll', handleScroll, true);
    viewport?.addEventListener('resize', updatePosition);
    viewport?.addEventListener('scroll', updatePosition);
    return () => {
      window.removeEventListener('resize', updatePosition);
      document.removeEventListener('scroll', handleScroll, true);
      viewport?.removeEventListener('resize', updatePosition);
      viewport?.removeEventListener('scroll', updatePosition);
    };
  }, [isOpen, openUpward, maxHeight, minHeight]);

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

  const close = () => setIsOpen(false);

  const closeAndRefocus = () => {
    setIsOpen(false);
    buttonRef.current?.focus({ preventScroll: true });
  };

  const handleSearchChange = (value: string) => {
    setQuery(value);
    // Enter picks the first match
    setActiveIndex(value.trim() ? 0 : -1);
    listRef.current?.scrollTo({ top: 0 });
  };

  const handleSearchKeyDown = (
    e: React.KeyboardEvent,
    { count, startIndex, onPick }: MenuRows
  ) => {
    // Enter and the arrows belong to the input method while it is composing
    if (e.nativeEvent.isComposing) return;

    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      if (count === 0) return;
      const from = activeIndex >= 0 ? activeIndex : startIndex;
      const next = from + (e.key === 'ArrowDown' ? 1 : -1);
      setActiveIndex(Math.max(0, Math.min(count - 1, next)));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (activeIndex >= 0 && activeIndex < count) onPick(activeIndex);
    } else if (e.key === 'Escape') {
      e.preventDefault();
      closeAndRefocus();
    }
  };

  return {
    isOpen: isOpen && !disabled,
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
  };
}
