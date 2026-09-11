import { useEffect, useId, useRef, useState } from "react";
import type { ComboProps } from "../types";
import "../assets/Combobox.css";

function OptionLabel({ label }: { label: string }) {
  const match = label.match(/^(.*):\s*(\d+)$/);
  return match ? (
    <><span>{match[1]}</span><span className="activity-filter-count">{match[2]}</span></>
  ) : <span>{label}</span>;
}

export function Combobox({ options, value, onChange, disabled = false }: ComboProps) {
  const [open, setOpen] = useState(false);
  const wrapper = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLDivElement>(null);
  const menuId = useId();

  useEffect(() => {
    if (!open) return;
    menu.current?.querySelector<HTMLButtonElement>('[aria-checked="true"]')?.focus();
    function closeOutside(event: PointerEvent) {
      if (!wrapper.current?.contains(event.target as Node)) setOpen(false);
    }
    document.addEventListener("pointerdown", closeOutside);
    return () => document.removeEventListener("pointerdown", closeOutside);
  }, [open]);

  return (
    <div className="activity-filter" ref={wrapper} onBlur={(event) => {
      if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
    }} onKeyDown={(event) => {
      if (event.key === "Escape") {
        setOpen(false);
        trigger.current?.focus();
      }
    }}>
      <button ref={trigger} type="button" className="activity-filter-trigger"
        aria-label={`Filtrar tareas: ${value.label}`} aria-haspopup="menu"
        aria-expanded={open} aria-controls={menuId} disabled={disabled}
        onClick={() => setOpen(!open)} onKeyDown={(event) => {
          if (event.key === "ArrowDown" || event.key === "ArrowUp") {
            event.preventDefault();
            setOpen(true);
          }
        }}>
        <OptionLabel label={value.label} />
        <svg className="activity-filter-chevron" width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="m6 9 6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      {open && (
        <div ref={menu} id={menuId} className="activity-filter-menu" role="menu" aria-label="Estado de las tareas"
          onKeyDown={(event) => {
            const buttons = Array.from(menu.current?.querySelectorAll<HTMLButtonElement>('button') ?? []);
            const index = buttons.indexOf(document.activeElement as HTMLButtonElement);
            let next: number;
            switch (event.key) {
              case "ArrowDown": next = (index + 1) % buttons.length; break;
              case "ArrowUp": next = (index - 1 + buttons.length) % buttons.length; break;
              case "Home": next = 0; break;
              case "End": next = buttons.length - 1; break;
              default: return;
            }
            event.preventDefault();
            buttons[next]?.focus();
          }}>
          {options.map((option) => (
            <button key={option.id} type="button" role="menuitemradio" tabIndex={-1}
              aria-checked={option.id === value.id} className="activity-filter-option"
              onClick={() => {
                onChange(option);
                setOpen(false);
                trigger.current?.focus();
              }}>
              <span className="activity-filter-check" aria-hidden="true">{option.id === value.id ? "✓" : ""}</span>
              <OptionLabel label={option.label} />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
