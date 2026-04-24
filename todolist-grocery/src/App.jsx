import { useEffect, useState } from 'react'
import './App.css'

function App() {

  const [list, setList] = useState([])
  const [input, setInput] = useState("")


  useEffect (() => {
    const dataLama = localStorage.getItem("myList")

    if(dataLama){
      setList(JSON.parse(dataLama))
    }

  }, [])

  useEffect(() => {
    if (list.length === 0) return;
    localStorage.setItem("myList", JSON.stringify(list))
  }, [list])

  const append = (e) =>{
    e.preventDefault()

    const daftarBarang = {
      id : Date.now(),
      name : input,
      isComplete : false
    }

    setList([...list, daftarBarang])
    setInput("");
  }

  const setStatusList = (id, status) => {
    setList(list.map((item) => item.id === id ? {...item, isComplete: status} : item));
  }

  return (
    <>
      <div>

        <h2>ToDo List</h2>

        <form className='input-container' onSubmit={append}>
          <input 
            type='text' 
            onChange={(e) => setInput(e.target.value)}
            value={input} 
            placeholder='Get some eggs...'
          />
          <button type='submit'>Add</button>
        </form>


        <div>
          {list.map((item) => (
            <div> 
              <input type='checkbox'/>
              <li>{item.name}</li>
            </div>
          ))}
        </div>
    
      </div>

    </>
  )
}

export default App
