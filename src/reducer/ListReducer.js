
let currId = 0;

function ListReducer(state,action){
    if(action.type == 'add'){
        const todoText = action.payload.text;
        currId++;
        return [...state , {text:todoText, id:currId}]
    }

    else if(action.type == 'save'){
        const targetId = action.payload.id
        const newText = action.payload.newText
        let newTodos = []
        state.forEach(element=>{
            if(element.id == targetId) newTodos.push({text:newText, id:targetId})
            else newTodos.push(element);
        })
        return newTodos
    }

    else if(action.type == 'delete'){
        let newTodos = []
        const targetId = action.payload.id
        state.forEach(element => {
            if(element.id != targetId){
                newTodos.push(element)
            }
        })
        return newTodos
    }

    else{
        console.log("unable to proceed request")
        return state
    }
}

export default ListReducer;