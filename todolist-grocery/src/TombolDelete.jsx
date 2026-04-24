import { useContext } from 'react';
import { TodoContext } from './App';

function TombolDelete() {
  const { deleteAll } = useContext(TodoContext);

  return (
    <button className='delete-button' onClick={deleteAll}>
      Delete All List
    </button>
  )
}

export default TombolDelete