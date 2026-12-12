import type { ComponentProps, ElementType, JSX, ReactNode } from "react"
import type { ButtonSize, ButtonVariant } from "../button/button"
import { cn } from "../cn"
import buttonStyles from "../button/button.module.css"
import iconButtonStyles from "../icon-button/icon-button.module.css"

export type IconButtonLinkProps<ComponentType extends ElementType = "a"> =
  IconButtonLinkInternalProps<ComponentType> &
    Omit<ComponentProps<ComponentType>, "children" | keyof IconButtonLinkInternalProps>

interface IconButtonLinkInternalProps<ComponentType extends ElementType = "a"> {
  as?: ComponentType
  icon?: ReactNode
  rounded?: boolean
  size?: ButtonSize
  variant?: ButtonVariant
}

export function IconButtonLink<ComponentType extends ElementType = "a">(
  props: IconButtonLinkProps<ComponentType>,
): JSX.Element {
  const {
    as: Component = "a",
    className = "",
    icon = "",
    rounded = false,
    size = 40,
    variant = "primary",
    ...rest
  } = props as IconButtonLinkProps

  const combinedClassName = cn(
    buttonStyles.base,
    buttonStyles[`rounded_${rounded ? "full" : "base"}_${size}`],
    buttonStyles[`size_${size}`],
    buttonStyles[`variant_${variant}`],
    buttonStyles.width_base,
    iconButtonStyles.base,
    iconButtonStyles[`size_${size}`],
    className,
  )

  return (
    <Component className={combinedClassName} data-component="icon-button-link" {...rest}>
      {icon}
    </Component>
  )
}
