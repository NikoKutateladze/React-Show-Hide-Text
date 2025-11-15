import { useState } from 'react'
import ComponentTxt from './Components/componentText.jsx'

function App() {
  const [show, setShow] = useState(false)
  const showHideText = () => {
    setShow(!show)
  }
  return (
    <>
      <button onClick={showHideText}><span>{show ? "Hide" : "Show"}</span> Hello World</button>
      {show && <ComponentTxt />}
    </>
  )
}

export default App
