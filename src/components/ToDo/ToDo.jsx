import Button from '../Button/Button'
import './ToDo.css'
import ToDoDispatchContext from '../../Context/ToDoDispatchContext'
import { useContext } from 'react'
import { useState } from 'react'

function ToDo({text,isCompleted = false,id}){
    const dispatch = useContext(ToDoDispatchContext)
    const [isEditing,setIsEditing] = useState(false)

    function deleteToDo(){
        dispatch({type:'delete' ,payload:{id}})
    }

    function editToDo(){
        setIsEditing(true)
    }

    function saveToDo(){
        const ele = document.getElementById("updatedText")
        const newText = ele.value
        if(newText == "") alert("Please Enter the ToDo first")
        else{
            setIsEditing(false)
            dispatch({type:"save", payload:{id,newText}})
        }
    }

    return(
        
        <div className='toDoWrapper'>
            {(isEditing == false) ?
                <>
                    <input type="checkbox" className='check'/>
                    <span className='toDo-text'>{text}</span>
                    <Button text="Edit" onClickHandler={editToDo}/>
                    <Button text="Delete" onClickHandler={deleteToDo}/>
                </>
            :
                <>
                    <input type="text" id="updatedText"/>
                    <Button text="Save" onClickHandler={saveToDo}/>
                </>
            }
        </div>
    )
}

export default ToDo;