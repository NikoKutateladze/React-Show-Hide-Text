import { useState } from 'react'

function App() {
  const [count, setCount] = useState(0);
  return (
    <>
      <h1>Count: {count}</h1>
      <button onClick = {() => setCount(count + 1)}>increment</button>
      <button onClick = {() => setCount(count + 1)}>decrement</button>
    </>
  )
}

export default App
