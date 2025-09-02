import { useEffect, useState } from "react";
import "./list.css";

function getAllTasksByUser(userName){
    return fetch(`https://playground.4geeks.com/todo/users/${userName}`)
        .then(resp => {
            console.log("get all tasks by user response: ", resp.ok, "-", resp.status)
            return resp.json()
        })
        .then(data => {
            console.log("get all tasks by user data: ", data.todos)
            return data.todos
        })
        .catch(error => console.log(error));
}

function deleteTask(taskId) {
    fetch(`https://playground.4geeks.com/todo/todos/${taskId}`, {
            method: "DELETE",
            headers: { "Content-Type": "application/json" }
        })
        .then(resp => console.log("delete task response: ", resp.ok, "-", resp.status))
        .then(() => console.log("deleted task: ", taskId))
        .catch(error => console.log(error));
}

function updateTask(taskId, updatedTask) {
    fetch(`https://playground.4geeks.com/todo/todos/${taskId}`, {
        method: "PUT",
        body: JSON.stringify(updatedTask),
        headers: { "Content-Type": "application/json" }
        })
        .then(resp => {
            console.log("update task response: ", resp.ok, "-", resp.status); 
            return resp.json();
        })
        .then(data => {
            console.log("update task data: ", data);
        })
        .catch(error => console.log(error));
}


export const List = ({updating, setUpdating}) => {
    const [tasks, setTasks] = useState([]);

    const updateTaskText = (e, taskToUpdateId, taskToUpdate) => {
        if(e.key === "Enter") {
            updateTask(taskToUpdateId, {...taskToUpdate, label: e.target.innerHTML});
            e.target.setAttribute("contentEditable", false);
        }
    }

    const updateHandler = (e) => {
        const li = e.target.parentElement.parentElement;
        const span = e.target.parentElement.previousSibling;

        li.style.cssText = "";
        span.style.cssText = "";
        span.setAttribute("contentEditable", true);

        const range = document.createRange();
        range.selectNodeContents(span);

        const selection = window.getSelection();
        
        selection.removeAllRanges();
        selection.addRange(range);
    }

    const checkTask = (e) => {
        const li = e.target.parentElement.parentElement;
        const span = e.target.parentElement.previousSibling;

        li.style.cssText = `
            background-color: rgba(70, 255, 28, 0.3);
            box-shadow: inset 0 0 20px 2px green;
        `;
        span.style.textDecorationLine = "line-through";
    }

    const deleteHandler = (taskId) => {
        deleteTask(taskId);
        setUpdating(true);
    };

    const buttonHandler = () => {
        tasks.map(task => {
            deleteTask(task.id);
            setUpdating(true);
        });
    }

    useEffect(() => {
        setUpdating(false);
    }, [tasks])

    useEffect(() => {
        getAllTasksByUser("joserey")
            .then(allTasks => {
                setTasks(allTasks)
            })
            .catch(error => console.log(error));        
    }, [updating])

    return (
        <>
            <div className={`text-center d-flex flex-column justify-content-${tasks.length !== 0 ? "start" : "center"}`} id="list-container">
                {
                    tasks.length === 0 ? 
                    <p>No tasks, add a task.</p> :
                    <ul className="list-group overflow-y-auto border border-gray">
                        {
                            tasks.map(todo => (
                                <li key={todo.id} className="list-group-item d-flex justify-content-between align-items-center">
                                    <span className="text-truncate" onKeyDown={(e) => updateTaskText(e, todo.id, todo)}>{todo.label}</span>
                                    <div className="btn-group align-items-center">
                                    <button 
                                        className="btn btn-secondary" 
                                        onClick={updateHandler}>
                                            &#9998;
                                    </button>
                                    <button 
                                        className="btn btn-success" 
                                        onClick={checkTask}>
                                            &#10003;
                                    </button>
                                    <button 
                                        className="btn btn-danger" 
                                        onClick={() => deleteHandler(todo.id)}>
                                            &#10008;
                                    </button>
                                    </div>
                                </li>
                            ))
                        }
                    </ul>
                }
            { tasks.length !== 0 && <button className="btn btn-primary w-50 mx-auto mt-3" onClick={() => buttonHandler()}>Clear list</button> }
            </div>
        </>
    )
}