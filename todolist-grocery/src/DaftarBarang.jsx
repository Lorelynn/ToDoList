import { useContext } from 'react';
import { TodoContext } from './App';

function DaftarBarang() {
  const { list, setStatusList } = useContext(TodoContext);

  return (
    <div className='todo-list'>
      {list.map((item) => (
        <div 
          key={item.id} 
          className={`todo-item ${item.isComplete ? 'completed' : ''}`}
        > 
          <input 
            type='checkbox' 
            checked={item.isComplete} 
            onChange={(e) => setStatusList(item.id, e.target.checked)}
          />
          <span>{item.name}</span>
        </div>
      ))}
    </div>
  )
}

export default DaftarBarang