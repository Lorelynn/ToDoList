import { useContext } from 'react';
import { TodoContext } from './App';

function FormInput() {
  const { input, setInput, append } = useContext(TodoContext);

  return (
    <form className='input-container' onSubmit={append}>
      <input 
        type='text' 
        onChange={(e) => setInput(e.target.value)}
        value={input} 
        placeholder='Get some eggs...'
      />
      <button type='submit'>Add</button>
    </form>
  )
}

export default FormInput