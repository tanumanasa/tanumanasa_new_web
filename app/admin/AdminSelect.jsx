'use client';

import { useEffect, useId, useRef, useState } from 'react';
import { createPortal } from 'react-dom';

export default function AdminSelect({
  id,
  name,
  options,
  value: controlledValue,
  defaultValue = '',
  ariaLabel,
  variant = 'field',
  disabled = false,
  submitOnChange = false,
  onChange,
}) {
  const generatedId = useId();
  const controlId = id || generatedId;
  const listboxId = `${controlId}-listbox`;

  const isControlled = controlledValue !== undefined;
  const [internalValue, setInternalValue] = useState(defaultValue);
  const currentValue = isControlled ? controlledValue : internalValue;

  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [menuStyle, setMenuStyle] = useState(null);

  const rootRef = useRef(null);
  const triggerRef = useRef(null);
  const menuRef = useRef(null);
  const hiddenRef = useRef(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!isControlled) setInternalValue(defaultValue);
  }, [defaultValue, isControlled]);

  const selectedOption = options.find((opt) => opt.value === currentValue) || options[0];

  function updatePosition() {
    const trigger = triggerRef.current;
    if (!trigger) return;
    const rect = trigger.getBoundingClientRect();
    const minWidth = variant === 'pill' ? 156 : Math.max(rect.width, 180);
    const estimatedHeight = Math.min(options.length * 38 + 14, 280);
    const spaceBelow = window.innerHeight - rect.bottom - 12;
    const openUp = spaceBelow < estimatedHeight && rect.top > estimatedHeight;

    let left = rect.left;
    if (left + minWidth > window.innerWidth - 12) {
      left = Math.max(12, window.innerWidth - minWidth - 12);
    }

    setMenuStyle({
      position: 'fixed',
      left,
      top: openUp ? undefined : rect.bottom + 6,
      bottom: openUp ? window.innerHeight - rect.top + 6 : undefined,
      minWidth,
      maxWidth: Math.min(320, window.innerWidth - 24),
    });
  }

  useEffect(() => {
    if (!open) return;
    updatePosition();

    const handlePointerDown = (event) => {
      if (
        rootRef.current?.contains(event.target) ||
        menuRef.current?.contains(event.target)
      ) {
        return;
      }
      setOpen(false);
    };
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };
    const handleScrollOrResize = () => setOpen(false);

    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    window.addEventListener('resize', handleScrollOrResize);
    window.addEventListener('scroll', handleScrollOrResize, true);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', handleScrollOrResize);
      window.removeEventListener('scroll', handleScrollOrResize, true);
    };
  }, [open]);

  function selectValue(nextValue) {
    if (!isControlled) setInternalValue(nextValue);
    if (hiddenRef.current) hiddenRef.current.value = nextValue;
    setOpen(false);
    onChange?.(nextValue);
    if (submitOnChange && hiddenRef.current?.form) {
      hiddenRef.current.form.requestSubmit();
    }
    triggerRef.current?.focus();
  }

  function handleTriggerKeyDown(event) {
    if (disabled) return;
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      if (!open) {
        setOpen(true);
        return;
      }
      const idx = options.findIndex((o) => o.value === currentValue);
      const delta = event.key === 'ArrowDown' ? 1 : -1;
      const next = options[(idx + delta + options.length) % options.length];
      if (next) selectValue(next.value);
    }
  }

  const triggerClass =
    variant === 'pill'
      ? `adm-select-trigger adm-select-pill ${selectedOption?.toneClass || ''}`
      : 'adm-select-trigger adm-select-field';

  return (
    <div ref={rootRef} className={`adm-select${open ? ' is-open' : ''}${variant === 'pill' ? ' is-pill' : ''}`}>
      {name && <input ref={hiddenRef} type="hidden" name={name} value={currentValue} />}
      <button
        ref={triggerRef}
        id={controlId}
        type="button"
        className={triggerClass}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listboxId}
        aria-label={ariaLabel}
        disabled={disabled}
        onClick={() => !disabled && setOpen((prev) => !prev)}
        onKeyDown={handleTriggerKeyDown}
      >
        <span className="adm-select-label">
          {selectedOption?.dot && <span className={`adm-select-dot ${selectedOption.toneClass || ''}`} aria-hidden="true" />}
          <span>{selectedOption?.label ?? ''}</span>
        </span>
        <svg className="adm-select-chevron" viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path d="M4 6l4 4 4-4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      {mounted && open && menuStyle && createPortal(
        <div
          ref={menuRef}
          id={listboxId}
          role="listbox"
          aria-label={ariaLabel}
          className="adm-select-portal adm-select-menu"
          style={menuStyle}
        >
          {options.map((opt) => {
            const isSelected = opt.value === currentValue;
            return (
              <button
                key={opt.value}
                type="button"
                role="option"
                aria-selected={isSelected}
                className={`adm-select-option${isSelected ? ' is-selected' : ''}`}
                onClick={() => selectValue(opt.value)}
              >
                <span className="adm-select-option-main">
                  {opt.dot && <span className={`adm-select-dot ${opt.toneClass || ''}`} aria-hidden="true" />}
                  <span>{opt.label}</span>
                </span>
                {isSelected && (
                  <svg className="adm-select-check" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                    <path d="M3.5 8.5L6.5 11.5L12.5 4.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                )}
              </button>
            );
          })}
        </div>,
        document.body
      )}
    </div>
  );
}
