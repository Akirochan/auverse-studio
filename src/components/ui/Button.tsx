import type { ButtonHTMLAttributes } from "react";
import { buttonBase, buttonDefault, buttonPrimary } from "./styles";

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> { primary?: boolean }

export function Button({ primary, className = "", type = "button", ...rest }: Props) {
  return <button type={type} className={`${buttonBase} ${primary ? buttonPrimary : buttonDefault} ${className}`} {...rest} />;
}
