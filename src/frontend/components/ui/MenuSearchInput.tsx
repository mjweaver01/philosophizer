interface MenuSearchInputProps {
  inputRef: React.RefObject<HTMLInputElement | null>;
  listId: string;
  /** Id of the row the arrow keys are on */
  activeRowId?: string;
  placeholder: string;
  value: string;
  onChange: (value: string) => void;
  onKeyDown: (e: React.KeyboardEvent) => void;
  openUpward: boolean;
}

/** The search box inside an open menu */
export function MenuSearchInput({
  inputRef,
  listId,
  activeRowId,
  placeholder,
  value,
  onChange,
  onKeyDown,
  openUpward,
}: MenuSearchInputProps) {
  return (
    <div
      className={`shrink-0 p-2 border-border ${
        openUpward ? 'border-t' : 'border-b'
      }`}
    >
      {/* 16px text on phones: iOS zooms the page into anything smaller */}
      <input
        ref={inputRef}
        type="text"
        role="combobox"
        aria-label={placeholder}
        aria-expanded
        aria-autocomplete="list"
        aria-controls={listId}
        aria-activedescendant={activeRowId}
        placeholder={placeholder}
        value={value}
        onChange={e => onChange(e.target.value)}
        onKeyDown={onKeyDown}
        autoComplete="off"
        autoCapitalize="none"
        autoCorrect="off"
        spellCheck={false}
        className="w-full px-3 py-1.5 text-base sm:text-sm bg-surface-secondary border border-border rounded text-text placeholder-text-muted focus:outline-none focus:ring-2 focus:ring-primary"
      />
    </div>
  );
}
