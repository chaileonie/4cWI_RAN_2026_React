import { useEffect, useState } from 'react'
import styles from './Countdown.module.css'

type Props = {
  start: number
}

export default function Countdown({ start }: Props) {
  const [count, setCount] = useState(start)

  useEffect(() => {
    if (count === 0) {
      return
    }

    const interval = window.setInterval(() => {
      setCount((current) => Math.max(0, current - 1))
    }, 1000)

    return () => window.clearInterval(interval)
  }, [count])

  const reset = () => {
    setCount(start)
  }

  return (
    <div className={styles.countdown}>
      <p>Countdown</p>
      <strong>{count}</strong>
      <button type="button" onClick={reset}>Neu starten</button>
    </div>
  )
}
