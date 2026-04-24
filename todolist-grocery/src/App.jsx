import { useEffect, useState, createContext, useContext } from 'react'
import './App.css'

import FormInput from './FormInput' 
import DaftarBarang from './DaftarBarang'
import TombolDelete from './TombolDelete'

export const TodoContext = createContext()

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
  
  const nilaiYangDisiarkan = {
    list, 
    input, 
    setInput, 
    append, 
    deleteAll, 
    setStatusList
  };

  return (
    <>
      <TodoContext.Provider value={nilaiYangDisiarkan}>
        <div className='list'>
          <span className='title'>ToDo List</span>

          <FormInput />
          <DaftarBarang />
          <TombolDelete />
          
        </div>
      </TodoContext.Provider>
    </>
  )
}

export default App
