import styles from './Marquee.module.css'

const ITEMS = [
  'Music',
  'Drama',
  'Film Production',
  'Performing Arts',
  'Skills Development',
  'Dance',
  'Youth Empowerment',
  'Storytelling',
]

/**
 * Infinite scrolling band of disciplines — a signature brand element.
 * The list is duplicated so the loop is seamless; pauses on hover.
 */
export default function Marquee() {
  const row = [...ITEMS, ...ITEMS]
  return (
    <div className={styles.marquee} aria-hidden>
      <div className={styles.track}>
        {row.map((item, i) => (
          <span key={i} className={styles.item}>
            <span className={styles.star}>✦</span>
            {item}
          </span>
        ))}
      </div>
    </div>
  )
}
