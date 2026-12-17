import { useEffect, useState } from 'react'
import styles from './Countdown.module.css'

type Props = {
  start: number
}

export default function Countdown({ start }: Props) {
  // count enthält den aktuellen Wert und ändert sich beim Countdown.
  const [count, setCount] = useState(start)

  useEffect(() => {
    // Bei null darf der Timer nicht weiter zählen.
    if (count === 0) {
      return
    }

    // setInterval läuft jede Sekunde und verkleinert count um eins.
    const interval = window.setInterval(() => {
      setCount((current) => Math.max(0, current - 1))
    }, 1000)

    // Beim Neuladen oder wenn count sich ändert wird der alte Timer gelöscht.
    return () => window.clearInterval(interval)
  }, [count])

  const reset = () => {
    // Der Button setzt den Countdown auf den übergebenen Startwert zurück.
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
