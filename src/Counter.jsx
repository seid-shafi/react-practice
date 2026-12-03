import React, {useState} from 'react';
function Counter(){
const [count, setCount] = useState(0);
const increament = () => {
setCount(count + 1);
}
const deacrement = () => {
setCount(count - 1);
}
const reset = () => {
setCount(0);
return <div>
   <p>{count}</p>
<button className ="count-display" onClick ="{deacrement}">Decreament</button>
</div>
}
}
export default Counter