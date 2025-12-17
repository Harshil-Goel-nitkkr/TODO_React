
import { useContext } from "react";
import ToDo from "../ToDo/ToDo"
import ToDoContext from "../../Context/ToDoContext";

function ToDoList(){
    const toDoList = useContext(ToDoContext)
    return(
        <div className="toDoListWrapper">
            {toDoList.map((element)=> <ToDo text={element.text} id={element.id} key={element.id}/>)}
        </div>
    )
}

export default ToDoList;