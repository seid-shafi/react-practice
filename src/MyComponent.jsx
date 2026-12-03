import React, {useState} from 'react'
function MyComponent(){
  const[car, setCar] = useState({year:2019,
                                 model:"Toyota",
                                 made:"china"});
     function  yearUpdate(event){
    setCar(c=> ({...car,year:event.target.value})
    );  
  }  
     function  modelUpdate(event){
    setCar(c=> ({...car,model:event.target.value})
    );  
  }  
     function  madeUpdate(event){
    setCar(c=> ({...car,made:event.target.value})
    );    
  }                      
return(
      <div>
        <p>My favorite car is:{car.model} {car.year} {car.made}</p>
        <input type="text" value={car.model} onChange={modelUpdate}/><br />
        <input type="text" value={car.made} onChange={madeUpdate}/><br />
         <input type="number" value={car.year} onChange={yearUpdate}/>
      </div>
    )
  }
  
export default MyComponent;