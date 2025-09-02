import { useEffect, useState } from "react"
import { List } from "../list/List";
import { Input } from "../input/Input";

function getAllUsers(){
    return fetch(`https://playground.4geeks.com/todo/users`)
        .then(resp => {
            console.log("get all users response: ", resp.ok, "-", resp.status)
            return resp.json()
        })
        .then(data => data.users)
        .catch(error => console.log(error));
}

function createUser(userName) {
     fetch(`https://playground.4geeks.com/todo/users/${userName}`, {
        method: "POST",
        body: JSON.stringify([]),
        headers: { "Content-Type": "application/json" }
    })
    .then(resp => {
        console.log(resp.ok, "_", resp.status)
        return resp.json();
    })
    .then(data => console.log("Created user: ", data))
    .catch(error => console.log(error))
}


const userExists = (myUser, userList) => userList.some(user => user["name"] === myUser);

export const TodoList = () => {
    const [updating, setUpdating] = useState(false);

    const userName = "joserey";

    useEffect(() => {
        getAllUsers()
            .then(allUsers => {
                console.log("All users: ", allUsers);
                !userExists(userName, allUsers) ? createUser(userName) : console.log("Your user is: ", userName);
            }
        );
    }, [])

    return (
        <div className="container my-4 h-100">
            <div className="row justify-content-center h-100">
                <div className="col-10 d-flex flex-column gap-1">
                    <Input setUpdating={setUpdating} />
                    <List updating={updating} setUpdating={setUpdating} />
                </div>
            </div>
        </div>
    )
}