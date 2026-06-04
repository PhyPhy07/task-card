import { useState } from 'react'

export default function TaskCard({ taskName, initialCompleted }) {
  const [completed, setCompleted] = useState(initialCompleted)

  const handleToggle = () => {
    setCompleted((prev) => !prev)
  }

  return (
    <div>
      <h1>{taskName}</h1>
      <p>{completed ? 'Completed' : 'Not Completed'}</p>
      <button type="button" onClick={handleToggle}>
        {completed ? 'Undo' : 'Complete'}
      </button>
    </div>
  )
}
