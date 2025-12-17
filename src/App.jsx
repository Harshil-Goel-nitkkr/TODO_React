
import './App.css'
import AddToDo from './components/AddToDo/AddToDo'
import ToDoList from './components/ToDoList/ToDoList'
import { useReducer } from "react"
import ListReducer from "./reducer/ListReducer"
import ToDoContext from './Context/ToDoContext'
import ToDoDispatchContext from './Context/ToDoDispatchContext'

function App() {
  const [toDoList,dispatch] = useReducer(ListReducer,[])
  return (
    <>
      <ToDoContext.Provider value = {toDoList} >
        <ToDoDispatchContext.Provider value={dispatch}>
          <div class="appWrapper">
            <h1 id="toDoHeading">TODO LIST</h1>
            <AddToDo />
            <ToDoList /> 
          </div>
        </ToDoDispatchContext.Provider>
      </ToDoContext.Provider>
    </>
  )
}

export default App
