import { useEffect, useState } from "react";
import useDebounce from "../hooks/useDebounce";

export default function List(){
    const[query,setQuery] = useState("");
    const debouncedSearch = useDebounce(query,500);
    const[data,setData] = useState([])

    useEffect(()=>{
        const controller = new AbortController();

        if(!debouncedSearch.trim()) return;

        fetch(`https://jsonplaceholder.typicode.com/posts?q=${debouncedSearch}`,{signal:controller.signal}).
        then((res)=>res.json()).
        then((data)=>{
            console.log(data);
            setData(data)
        })

        return ()=> controller.abort();
    },[debouncedSearch])

    return(
        <div>
            <input type="text" value={query} onChange={(e)=> setQuery(e.target.value)} placeholder="search..." />

            {
                data.map((post)=>(
                    <div key={post.id}>
                        <p>{post.title}</p>
                        <p>{post.body}</p>
                    </div>
                ))
            }
        </div>
    )
}