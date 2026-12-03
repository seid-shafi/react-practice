import React, {useState} from 'react';
function Components(){
  const [foods, setFood] = useState(["apple","Orange","Mango"]
  )
  function handleFood(){
   const FoodMarket = document.getElementById("foodId").value;
   document.getElementById("foodId").value = "";
   setFood(f =>[...f,FoodMarket]);
  }
  function handleRemoveFood(index){
setFood(foods.filter((_,i) => i !== index));
  }
  
  return(
   <div>
<h2>List of Foods</h2>
<ul>{foods.map((food, index) => (
    <li key={index} onClick ={()=> handleRemoveFood(index)}>{food}</li>))}
</ul>
<input type="text" id= "foodId"  placeholder='Enter food name'/>
<button onClick={handleFood}>Add Food</button>
   </div>
  )

}
export default Components 
