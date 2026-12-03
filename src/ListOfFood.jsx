import React, {useState} from 'react'
function ListOfFood(){
const [foods,SetFood] = useState("Banan","orange","cabage");
function handleAddFood(){

}
function handleRemoveFood(){


const newFood = document.getElemnetById("foodInput").value;
document.getElementById("foodInput").value = "";
return(
    <div>
        <h2>List of food</h2>
        <ul>
      
        </ul>
        <input type="text" id='foodInput' placeholder='Enter food name:' />
    </div>
)
}
export default ListOfFood