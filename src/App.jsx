import './App.css'
import { useSelector, useDispatch } from 'react-redux'
import { desc, increment, incrementByAmount } from './features/counter/counterSlice'
import React from 'react'

function App() {
  const count = useSelector((state) => state.counter.value)
  const dispatch = useDispatch()

  const [inputValue, setInputValue] = React.useState(0)

  return (
    <>
      <input
        type="number"
        onChange={(e) => setInputValue(+e.target.value)}
      />

      <button onClick={() => dispatch(increment())}>+</button>
      <span>{count}</span>
      <button onClick={() => dispatch(desc())}>-</button>

      <button onClick={() => dispatch(incrementByAmount(inputValue))}>
        By Amount
      </button>
    </>
  )
}

export default App
