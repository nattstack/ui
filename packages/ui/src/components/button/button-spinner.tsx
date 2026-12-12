import type { CSSProperties, JSX } from "react"
import styles from "./button-spinner.module.css"

const SIZE = 18

const BAR_COUNT = 12

const BARS = Array.from({ length: BAR_COUNT }, (_, index) => index)

export function ButtonSpinner(): JSX.Element {
  return (
    <div
      className={styles.base}
      data-component="button-spinner"
      style={{ "--size": `${SIZE}px` } as CSSProperties}
    >
      {BARS.map((index) => (
        <div className={styles.bar} key={index} />
      ))}
    </div>
  )
}
