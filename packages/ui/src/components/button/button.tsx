// oxlint-disable react/button-has-type

import type { ComponentProps, JSX, ReactNode } from "react"
import { ButtonSpinner } from "../button/button-spinner"
import { cn } from "../cn"
import buttonStyles from "./button.module.css"

export interface ButtonProps extends Omit<ComponentProps<"button">, "children"> {
  fullWidth?: boolean
  iconEnd?: ReactNode
  iconStart?: ReactNode
  label?: string
  loading?: boolean
  rounded?: boolean
  size?: ButtonSize
  variant?: ButtonVariant
}
export type ButtonSize = 32 | 36 | 40 | 44 | 48

export type ButtonVariant = "accent" | "ghost" | "primary" | "secondary"

export function Button(props: ButtonProps): JSX.Element {
  const {
    className = "",
    disabled = false,
    fullWidth = false,
    iconEnd = "",
    iconStart = "",
    label = "",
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
    buttonStyles[`width_${fullWidth ? "full" : "base"}`],
    (disabled || loading) && buttonStyles.disabled,
    className,
  )

  const isDisabled = disabled || loading

  return (
    <button className={combinedClassName} data-component="button" disabled={isDisabled} {...rest}>
      {!loading && iconStart}
      {loading && <ButtonSpinner />}
      {label}
      {iconEnd}
    </button>
  )
}
