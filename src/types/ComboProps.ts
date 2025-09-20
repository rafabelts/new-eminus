import type React from "react";
import type { ComboOption } from "./ComboOption";

export type ComboProps = {
  options: Array<ComboOption>;
  value: ComboOption;
  onChange: (option: ComboOption | null) => void;
  disabled?: boolean;
  style: React.CSSProperties;
};
