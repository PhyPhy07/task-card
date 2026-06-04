import TaskCard from './components/TaskCard'
import './App.css'

function App() {
  return (
    <div>
      <TaskCard taskName="Fix bug in code" initialCompleted={false} />
      <TaskCard taskName="Fix styling issues" initialCompleted={false} />
      <TaskCard taskName="Add new feature" initialCompleted={true} />
    </div>
  )
}

export default App
