import { useEffect, useState } from "react";
import "./input.css";

function postTask(userName, task) {
    fetch(`https://playground.4geeks.com/todo/todos/${userName}`, {
        method: "POST",
        body: JSON.stringify({label: task.label, is_done: false}),
        headers: { "Content-Type": "application/json" }
        })
        .then(resp => {
            console.log(resp.ok, "-", resp.status); 
            return resp.json();
        })
        .then(data => {
            console.log("createTask data: ", data)
        })
        .catch(error => console.log(error));
}

export const Input = ({setUpdating}) => {
    const [task, setTask] = useState({label: "", is_done: false});

    const inputHandler = (e) => {
       if(e.key === "Enter") {
            setTask({label: e.target.value.trim(), is_done: false});
            e.target.value = "";
       }
    };

    useEffect(() => {
        if(task.label) {
            postTask("joserey", task);
            setUpdating(true);
        } 
    }, [task])

    return (
        <div className="form-group row mx-1 mb-4">
            <label className="col-form-label col-2" htmlFor="task">Task:</label>
            <div className="col">
                <input 
                    className="form-control h-75" 
                    type="text" 
                    id="task" 
                    placeholder="What do you have to do today?"
                    defaultValue={""}
                    onKeyDown={inputHandler} />
            </div>
        </div>
    )
}