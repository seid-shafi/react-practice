
function MYApp(){
    const [name, setName] = useState("gust");
    const [quantity, setQuantity]= useState(1);
    const [comment, setComment] = useState("");
    const [ payment, setPayment] = useState("");
    const [swich, setSwich] = useState("");
   
function lampSwitch(event){
    setSwich(event.target.value);
}
    
    function myPaymntoption(event){
        setPayment(event.target.value);
    }

     function handleNameChange(event){
    setName(event.target.value);
    }
    function handleQuantityChange(event){
        setQuantity(event.target.value);
    }
    function commentSection(event){
setComment(event.target.value);
    }
return(
<div>
    <textArea value = {comment} onChange = {commentSection} placeholder='have a nice night'></textArea>
    <p>Comment:{comment}</p>
    <input onChange={handleNameChange} value = {name}></input>
    <p>Name:{name}</p>
    <input onChange = {handleQuantityChange} value = {quantity} type = {"number"}/>
   <p>Quantity:{quantity}</p>
   <select value = {payment} onChange={myPaymntoption}> 
    <option value="">select an option</option>
    <option value="visa">visa</option>
     <option value="mastercard">masterCard</option>
    <option value="giftcard">GiftCard</option>
   </select>
   <p>payment:{payment}</p>
  <label>
    <input type = "radio" value = "ON" 
    checked ={swich === "ON"} onChange = {lampSwitch}/>
    switch ON
  </label>
  <label><br></br>
    <input type = "radio" value = "OFF" 
    checked ={swich === "OFF"} onChange = {lampSwitch}/>
    switch OFF
  </label>
  <p>lamp: {swich}</p>
</div>
)
}
export default MYApp






 /*<label>
<input type = "radio" value = "pick up"
checked = {shipping === "pick up"} onChange = {myShipping} />pick up
</label>
<label>
<input type = "radio" value = "delivery"
checked = {shipping === "delivery"}  onChange= {myShipping}/>
delivery
   </label>
   <p>Shipping: {shipping}</p>
   function myShipping(event){
    setShipping(event.target.value);
    }
     const [shipping, setShipping] = useState("");*/