"use client";

import React, { useRef, useState } from "react";
import List from "./component/List/page";
import Link from "next/link";

interface todo {
  completed: boolean;
  text: string;
}

function page() {
  const [todos, setTodos] = useState<todo[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleInput = () => {
    if (inputRef.current && inputRef.current.value.trim() != "") {
      // This code will only run if inputRef.current is NOT null
      const text = inputRef.current.value;
      const newItem = { completed: false, text };
      setTodos([...todos, newItem]);
      inputRef.current.value = "";
    }
  };

  const handleComplete = (index: number) => {
    const newTodos = [...todos];
    newTodos[index].completed = !newTodos[index].completed;
    setTodos(newTodos);
  };

  const handleDelete = (index:number)=>{
    const itemToDelete = todos[index];
    if (itemToDelete && itemToDelete.completed){
      // remove here
      const newTodos = todos.filter((text,ind)=>ind!=index);
      setTodos(newTodos);
    } 
    
  }

  return (
    <div>
      <section>
        <div>
          <h1>To Do List</h1>
        </div>
        <div>
          {/* List  */}
          <ul>
            {todos.map(({ text, completed }, index) => (
              
                <div className="container">
                <li
                  className={completed ? "completed" : "uncompleted"}
                  key={index + 1}
                  onClick={() => handleComplete(index)}
                >
                  {text}
                </li>
                <button onClick={()=>handleDelete(index)}>
                  <img src="/btn3.png" alt="btn" />
                </button>
                </div>
              
            ))}
          </ul>
        </div>
        <div>
          {/* Add Task */}
          <input ref={inputRef} placeholder="Add New Task"></input>
          <button onClick={handleInput}>Add</button>
        </div>
      </section>
    </div>
  );
}

export default page;
