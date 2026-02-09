import React, { useState } from 'react'
import { Btnn, Frm, Input, Li, Wrapper } from './styles'
import { Button } from '@mui/material'

const Todolistcomp = () => {
    const [todo, Settodo] = useState([])
    const [task, Settask] = useState("")

    const addtodo = (event) => {
        event.preventDefault();
        const value = task.trim();
        if (!value) return;

        const newTodo = {
            id: Date.now(),
            text: value,
            done: false,
        };

        Settodo((prev) => [...prev, newTodo]);
        Settask("")
    }

    const Handleremove = (id) => {
        Settodo((prev) => prev.filter((data) => data.id !== id));
    }
    const handleclreaAll = () => {
        Settodo([])
    }
    console.log(todo)

    const toggletodo = (id) => {
        Settodo((prev)=> 
            prev.map((data)=> 
                data.id === id 
        ? {...data, done: !data.done} : data))
    }


    return (
        <Wrapper>
            <Frm onSubmit={addtodo}>
                <Input
                    type="text"
                    value={task}
                    onChange={(e) => Settask(e.target.value)}

                />
                <Button variant="contained">Add</Button>
                <Button onClick={handleclreaAll} variant="outlined">Clearout </Button>
                
            </Frm>
            <span>total: {todo.length}</span>
            <span>done: {todo.filter((data)=> data.done).length}</span>
            <ul>
                {todo.map((Data) => {
                    return (
                        <Li key={Data.id}
                        
                        >
                            <input 
                            type="checkbox" 
                            checked={Data.done}
                            onChange={()=> toggletodo(Data.id)}
                            />
                            <span 
                            style={{
                                textDecoration: Data.done ? "line-through" : "none",
                            }}>
                                {Data.text}
                            </span>
                            
                            <Btnn onClick={() => Handleremove(Data.id)}>delete</Btnn>
                        </Li>
                    )

                })
                }
            </ul>
        </Wrapper>
    )
}

export default Todolistcomp