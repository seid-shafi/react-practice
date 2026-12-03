import React, {useState, useEffect}  from "react";
function MyComponents(){
    
    const [count, setCount] = useState(0);
    const [color,setColor] = useState("green");
    useEffect(() => {
     document.title = `count: ${count} ${color}`;
 
    },[count, color])
function addCount(){
    setCount(c => c + 1);
}
function subtractCount(){
    setCount(c => c - 1);
    }
    function changeColor(){
        setColor(c => c === "green" ? "red" : "green");
    }


    return(
        <>
       <p style={{color : color}}>count:{count}</p>
       <button onClick={addCount}>add</button>
       <button onClick={subtractCount}>Subtract</button>
       <button onClick={changeColor}>Change color</button>
</>
    )
}
export default MyComponents;
