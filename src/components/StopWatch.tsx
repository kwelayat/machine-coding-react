import { useEffect, useRef, useState } from "react";

export default function StopWatch(){
    const[seconds,setSeconds] = useState(0);
    const[isRunning,setIsRunning] = useState(false);

    const timerRef = useRef(null);

    useEffect(()=>{
        if(isRunning){
            timerRef.current = setInterval(()=>{
                setSeconds(prev=>prev+1)
            },1000)
        }

        return ()=> clearInterval(timerRef.current)
    },[isRunning])

    const handleStart = ()=>{
        setIsRunning(true);
    }

    const handlePause = ()=>{
        setIsRunning(false)
    }

    const handleReset = ()=>{
        setIsRunning(false)
        setSeconds(0)
    }


    const formatTime = ()=>{
        const hrs = String(Math.floor(seconds/3600)).padStart(2,"0")
        const mins = String(Math.floor((seconds%3600)/60)).padStart(2,"0");
        const secs = String(Math.floor(seconds%60)).padStart(2,"0")

        return `${hrs}:${mins}:${secs}`
    }

    return(
        <div>
            <h1>{formatTime()}</h1>

            <div>
                <button onClick={handleStart}>Start</button>
                <button onClick={handlePause}>Pause</button>
                <button onClick={handleReset}>Reset</button>
            </div>
        </div>
    )
}