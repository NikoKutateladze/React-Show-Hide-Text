import { useState } from 'react'

function App() {
  const [arr, setArray] = useState([
    { text: "a", checked: false },
    { text: "b", checked: false },
    { text: "c", checked: false }
  ])
  const [input, setInput] = useState("");

  const [checkBox, setCheckBox] = useState(false);
  return (
    <>
      <div id="container">
        <div id="input-button">
          <h1>✨ To-Do List ✨</h1>
          <input type="text" placeholder='Enter a new task...'
            onChange={e => setInput(e.target.value)}
          />
          <button onClick={() => {
            if (input !== "") {
              setArray([...arr, { text: input, checked: false }])
              setInput("")
            }

          }}
          >Add</button>

        </div>
        <ul>
          {arr.map((item, index) => (
            <li key={index}
            ><span style={{ textDecoration: item.checked ? "line-through" : "none" }}>
                {item.text}
              </span>
              <input type='checkbox' onChange={() => {
                const newArr = [...arr];
                newArr[index].checked = !newArr[index].checked
                setArray(newArr)

              }} /><button id="deleteButton" onClick={() => {
                setArray(arr.filter((itm, i) => i !== index))
              }}>x</button></li>
          ))}

        </ul>
      </div>
    </>
  )
}

export default App
