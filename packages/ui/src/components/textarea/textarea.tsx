import type { ComponentProps, JSX } from "react"
import { cn } from "../cn"
import inputStyles from "../input/input.module.css"
import textareaStyles from "./textarea.module.css"

export interface TextareaProps extends Omit<ComponentProps<"textarea">, "aria-pressed"> {
  active?: boolean
  invalid?: boolean
  rounded?: boolean
  valid?: boolean
}

export function Textarea(props: TextareaProps): JSX.Element {
  const { className = "", active = false, invalid, rounded = false, valid, ...rest } = props

  const combinedClassName = cn(
    inputStyles.base,
    textareaStyles.base,
    inputStyles[`rounded_${rounded ? "full" : "base"}`],
    className,
  )

  return (
    <textarea
      className={combinedClassName}
      data-component="textarea"
      data-is-active={active}
      data-is-invalid={invalid}
      data-is-valid={valid}
      rows={2}
      {...rest}
    />
  )
}
