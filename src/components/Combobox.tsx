import { useState } from "react";
import type { ComboOption, ComboProps } from "../types";

export function Combobox({
  options,
  value,
  onChange,
  disabled = false,
  style,
}: ComboProps) {
  const [open, setOpen] = useState<boolean>(false);

  function changeValue(newValue: ComboOption) {
    onChange?.(newValue);
    setOpen(false);
  }

  return (
    <div>
      <button style={style} onClick={() => !disabled && setOpen(!open)}>
        {value.label}
      </button>

      {open && (
        <div style={style}>
          {options &&
            options
              .filter((option) => option.id !== value.id)
              .map((option) => (
                <p onClick={() => changeValue(option)}>{option.label}</p>
              ))}
        </div>
      )}
    </div>
  );
}
