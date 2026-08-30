import { use, useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const [list, setList] = useState([{id:"112239083", color: "aliceblue", text: "Hello world2"}, {id:"11223648823", color: "blue", text: "Hello world2"}, {id:"12111567883", color: "orange", text: "Hello world2"}, {id:"1122118883", color: "aliceblue", text: "Hello world3"}, {id:"11223648883", color: "green", text: "Hello world4"}])
  const [todoName, setTodoName] = useState("")
  const [color, setColor] = useState("")
  const [editName, setEditName] = useState("")
  const [editColor, setEditCOlor] = useState("")
  const [editId, setEditId] = useState("")
  useEffect(()=>{

  },[])

  const changeToDoName = (e) =>{
    setTodoName(e.target.value)
  }
  const changeColor = (e)=>{
    setColor(e.target.value)
  }
  const addToDo = () =>{
    console.log(todoName, color);
    let holdRandomNumber = ""
    
    for (let index = 0; index < 11; index++) {
      const randomNumber = Math.floor(Math.random()*9)
      holdRandomNumber += randomNumber
    }
    const id = holdRandomNumber

    setList(prev=> [{id: id, color: color, text: todoName}, ...prev])
    setTodoName("")
    setColor("")
  }

  const filterList = () =>{
    setList(prev => prev.filter(items => items.id == "112239083"))
    console.log(filterArray); 
  }

  const editTOdo = (id)=>{
    const checkObj = list.filter(prev=> prev.id == id)
    const obj = checkObj[0]
    console.log(obj);
    setEditName(obj.text)
    setEditCOlor(obj.color)
    setEditId(obj.id)
  }

  const changeEditName =(e) =>{
    setEditName(e.target.value)
  }

  const changeColorEdit = (e) =>{
    setEditCOlor(e.target.value)
  }

  const saveEdit =()=>{
    setList(prev=> prev.map((output, index, array)=>{
      if (output.id == editId) {
        return {...output, color:editColor, text:editName}
      }
      return output
    }))
  }

  const deleteTodo = (id) =>{
    setList(prev=> prev.map((output, index, array)=>{
      if (output?.id != id) {
        return output
      }
    }))
    setList(prev=> prev.filter(item => item))
  }


  useEffect(() => {
    console.log(list);
    
  }, [list])
  

  return (
    <div className='todo-parent'>
      <div className="addTodo">
        <h1>Add Todo</h1>
        <input value={todoName} onChange={(e)=>{changeToDoName(e)}} type="text" placeholder='Input Your Text' />
        <input value={color} onChange={(e)=>{changeColor(e)}} type="color" name="" id="" />
        <button onClick={addToDo}>Add ToDo</button>
      </div>
      <div className="map-todo">
        <h1>Tilux Todo</h1>
        <div className="todo-display">
          {
            list.map((output, index, array)=>{
              return(
                <div className="todo">
                  <p>{index + 1}</p>
                  <div className="color" style={{background: output?.color}}></div>
                  <p>{output?.text}</p>
                  <div>
                    <button onClick={()=>{editTOdo(output?.id)}}>Edit</button>
                    <button onClick={()=>{deleteTodo(output?.id)}}>Delete</button>
                  </div>
                </div>
              )
            })
          }
        </div>
      </div>
      <div className="addTodo">
        <h1>Edit Todo</h1>
        <input type="text" placeholder='Input Your Text' value={editName} onChange={(e)=>{changeEditName(e)}}/>
        <input type="color" name="" id="" value={editColor} onChange={(e)=>{changeColorEdit(e)}}/>
        <button onClick={saveEdit}>Add ToDo</button>
      </div>
    </div>
  )
}

export default App
