import type { ComponentProps, ElementType, JSX, ReactNode } from "react"
import type { ButtonSize, ButtonVariant } from "../button/button"
import { cn } from "../cn"
import buttonStyles from "../button/button.module.css"

export type ButtonLinkProps<ComponentType extends ElementType = "a"> =
  ButtonLinkInternalProps<ComponentType> &
    Omit<ComponentProps<ComponentType>, "children" | keyof ButtonLinkInternalProps>

interface ButtonLinkInternalProps<ComponentType extends ElementType = "a"> {
  as?: ComponentType
  fullWidth?: boolean
  iconEnd?: ReactNode
  iconStart?: ReactNode
  label?: string
  rounded?: boolean
  size?: ButtonSize
  variant?: ButtonVariant
}

export function ButtonLink<ComponentType extends ElementType = "a">(
  props: ButtonLinkProps<ComponentType>,
): JSX.Element {
  const {
    as: Component = "a",
    className = "",
    fullWidth = false,
    iconEnd = "",
    iconStart = "",
    label = "",
    rounded = false,
    size = 40,
    variant = "primary",
    ...rest
  } = props as ButtonLinkProps

  const combinedClassName = cn(
    buttonStyles.base,
    buttonStyles[`rounded_${rounded ? "full" : "base"}_${size}`],
    buttonStyles[`size_${size}`],
    buttonStyles[`variant_${variant}`],
    buttonStyles[`width_${fullWidth ? "full" : "base"}`],
    className,
  )

  return (
    <Component className={combinedClassName} data-component="button-link" {...rest}>
      {iconStart}
      {label}
      {iconEnd}
    </Component>
  )
}
