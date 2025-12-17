import { useContext } from 'react';
import ToDoDispatchContext from '../../Context/ToDoDispatchContext';
import Button from '../Button/Button'
import './AddToDo.css'

function AddToDo(){
    const dispatch = useContext(ToDoDispatchContext)
    function add(){
        const text = document.getElementById("toDoInput").value
        if(text == ""){
            alert("Please Enter the ToDo First")
        }
        else{
            dispatch({
                type:"add",
                payload:{
                    text
                }
            })
            document.getElementById("toDoInput").value = ""
        }
    }
    return(
        <div>
            <input type="text" id="toDoInput"/>
            <Button text="Add" onClickHandler={()=>add()}/>
        </div>
    )
}

export default AddToDo;