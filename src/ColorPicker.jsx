import React, {useState} from 'react';
function ColorPicker(){
    const [color,setColor] = useState("green");

    function colorProject(event){
        setColor(event.target.value);
    }
return(
    <div className='class-picker-container'>
        <h1>Color Picker</h1>
        <div className='display-color' style ={{backgroundColor: color}}>
        <p>Selectod Color:{color}</p>
        </div>
        <label> selct a color</label>
        <input type="color" value = {color} onChange={colorProject}/>
    </div>
)
}
export default ColorPicker
