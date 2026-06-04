import { render, screen } from '@testing-library/react'
import TaskCard from '../TaskCard'
import userEvent from '@testing-library/user-event'

describe('TaskCard', () => {
   test('renders task card', () => {
        render(<TaskCard taskName="Fix bug in code" initialCompleted={false} />)
        const taskName = screen.getByText('Fix bug in code')
        expect(taskName).toBeInTheDocument()
    })

    test('renders task card with completed state', () => {
        render(<TaskCard taskName="Fix bug in code" initialCompleted={true} />)
        const taskName = screen.getByText('Fix bug in code')
        expect(taskName).toBeInTheDocument()
        expect(screen.getByText('Completed')).toBeInTheDocument()
    })
    test('toggles completed state when button is clicked', () => {
        render(<TaskCard taskName="Fix bug in code" initialCompleted={false} />)
        const button = screen.getByRole('button', { name: 'Complete' })
        userEvent.click(button)
        expect(screen.getByText('Complete')).toBeInTheDocument()
    })
    
    
})