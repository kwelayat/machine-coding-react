import { useState } from "react";

const tasks = [
    { id: 1, task: "Learn JS", deps: [] },
    { id: 2, task: "Learn React", deps: [1] },
    { id: 3, task: "Learn Next.js", deps: [1, 2] },
    { id: 4, task: "Build project", deps: [2, 3] },
  ];

  export default function TaskManager(){
    const[checked,setChecked] = useState({});


    return (
        <div>
            {
                tasks.map((task)=>(
                    <span>{task.task}</span>
                ))
            }
        </div>
    )
  }