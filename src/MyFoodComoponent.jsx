import { useState } from "react";

function FoodComponent(){
    const [foods ,setFood] = useState("mango", "Apple");
    return(
        <div>
            <h2>List Food</h2>
            <ul>
                {foods.map((foods.index) => <li key = {index}>{food}</li>)}
            </ul>
            <input type="text" id="foodInput" placeholder="Enter food name" />
            <button>Add Food</button>
        </div>
    )
}