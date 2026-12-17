import React from 'react'
import { useEffect } from 'react'

type Props = {
    name: string
    subjects: string[]
}

export default function School({ name, subjects }: Props) {
    const [likes, setLikes] = React.useState(0)

    useEffect(() => {
        if (likes % 5 === 0) {
            alert(`You liked ${name} ${likes} times!`)
        }
    }, [likes])

    return (
        <div>
            <div>Name: {name}</div>
            <div>
                <ul>{subjects.map(subject =>
                    <li key={subject}>{subject}</li>
                )}
                </ul>
            </div>
            <button onClick={() => {
                setLikes(likes + 1)
                console.log('liked ${name')
            }}>Like ({likes})
            </button>
        </div>
    )
}