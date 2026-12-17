import styles from './Pictures.module.css'
import Card from '../Card.tsx'


type Props = {}

export default function Pictures({ }: Props) {
    return (
        <div className={styles.cardcontainer}>
            <Card title="Peter" text="Hallo, ich bin Peter!" image="https://picsum.photos/150/200" />
            <Card title="Susi" text="Hallo, ich bin Susi!" image="https://picsum.photos/150/200" />

        </div>
    )
}