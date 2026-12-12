// oxlint-disable react/button-has-type

import type { JSX, ReactNode } from "react"
import type { ButtonProps } from "../button/button"
import { ButtonSpinner } from "../button/button-spinner"
import { cn } from "../cn"
import buttonStyles from "../button/button.module.css"
import iconButtonStyles from "./icon-button.module.css"

export interface IconButtonProps extends Omit<
  ButtonProps,
  "fullWidth" | "iconEnd" | "iconStart" | "label"
> {
  icon?: ReactNode
}

export function IconButton(props: IconButtonProps): JSX.Element {
  const {
    className = "",
    disabled = false,
    icon = "",
    loading = false,
    rounded = false,
    size = 40,
    variant = "primary",
    ...rest
  } = props

  const combinedClassName = cn(
    buttonStyles.base,
    buttonStyles[`rounded_${rounded ? "full" : "base"}_${size}`],
    buttonStyles[`size_${size}`],
    buttonStyles[`variant_${variant}`],
    buttonStyles.width_base,
    (disabled || loading) && buttonStyles.disabled,
    iconButtonStyles.base,
    iconButtonStyles[`size_${size}`],
    className,
  )

  const isDisabled = disabled || loading

  return (
    <button
      className={combinedClassName}
      data-component="icon-button"
      disabled={isDisabled}
      {...rest}
    >
      {!loading && icon}
      {loading && <ButtonSpinner />}
    </button>
  )
}
