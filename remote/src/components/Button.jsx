import "./Button.css"
import { useNavigate } from "react-router-dom"
import { useState } from "react"

export const Button = () => {
  const [state, setState] = useState(0)
  const navigate = useNavigate()

  const handleClick = () => {
    setState((s) => s + 1)
    // Navigate to new-page within the remote1 context
    navigate('/remote1/new-page')
  }

  return (
    <div>
      <button id='click-btn' className='shared-btn' onClick={handleClick}>
        Click me to navigate: {state}
      </button>
    </div>
  )
}

export default Button