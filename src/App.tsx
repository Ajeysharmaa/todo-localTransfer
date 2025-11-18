import { useEffect, useState } from 'react'
import './App.css'

function App() {

  const [data,setData] = useState<string[]>([]);
  const [todo, setTodo] = useState('');
  const [editIndex, setEditIndex] = useState<number | null>(null);
  const [editText,setEditText] = useState('');


  useEffect(()=>{
    localStorage.setItem('todo',JSON.stringify(data))
  },[data])


  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) =>{
       const text = e.target.value;
       console.log(text, 'enter')
       setTodo(text.trim());
  }

  const handleSubmit = () =>{
    setData(()=>[...data, todo])
    setTodo('');
    console.log(data, 'save')
  }

  const handleDelete = (index : number) =>{
      const filteredData = data.filter((_,idx)=>idx !== index );
      setData(filteredData)
  }

  const handleEdit = (idx:number) =>{
    setEditIndex(idx);
    setEditText(data[idx])
  }

  const handleEditChange = (e : React.ChangeEvent<HTMLInputElement>) =>{
      setEditText(e.target.value)
  }

  const saveEdit = () =>{
    const value  = data.map((it,i)=> i === editIndex ? editText : it )
    setData(value);
     setEditText('');
    setEditIndex(null);
  }

  const cancelEdit = () =>{
    setEditText('');
    setEditIndex(null);
  }



  return (
    <>
    <div>
      <label>Todo : </label>
      <input value={todo} onChange={handleChange} />
      <button onClick={handleSubmit}>Add</button>
    </div>
    {data.map((item,idx)=>
      <>
      <div>
          {editIndex === idx ? (
            <>
            <input value={editText} onChange={(e)=>handleEditChange(e)} />
            <button onClick={()=>saveEdit()}>save</button>
            <button onClick={()=>cancelEdit}>cancel</button>
            </>
          ) : (
          <>
            <span>{item}</span>
            <button onClick={()=>handleEdit(idx)}>Edit</button>
            <button onClick={()=>handleDelete(idx)}>Delete</button>
          </>

          )
          
          }
      </div>
      </>
    )}
    </>
  )
}

export default App
