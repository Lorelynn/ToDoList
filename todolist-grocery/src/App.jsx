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

    if(input.trim() === "") return;

    const daftarBarang = {
      id : Date.now(),
      name : input,
      isComplete : false
    }

    setList([...list, daftarBarang])
    setInput("");
  }

  const deleteAll = () => {
    setList([]);
  }

  const setStatusList = (id, status) => {
    setList(list.map((item) => item.id === id ? {...item, isComplete: status} : item));
  }

  return (
    <>
      <div className='list'>
        
        <span className='title'>ToDo List</span>

        <form className='input-container' onSubmit={append}>
          <input 
            type='text' 
            onChange={(e) => setInput(e.target.value)}
            value={input} 
            placeholder='Get some eggs...'
          />
          <button type='submit'>Add</button>
        </form>


        <div className='todo-list'>
          {list.map((item) => (
            <div 
              key={item.name} 
              className={`todo-item ${item.isComplete ? 'completed' : ''}`}> 
              
              <input 
                type='checkbox' 
                checked={item.isComplete} 
                onChange={(e) => setStatusList(item.id, e.target.checked)}/>
              <span>{item.name}</span>

            </div>
          ))}
        </div>

        <button className='delete-button' onClick={() => deleteAll()}>Delete All List</button>
    
      </div>

    </>
  )
}

export default App
