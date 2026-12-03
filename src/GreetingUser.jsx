
interface GreetingProps{
      isEnteredSchool: boolean;
      studentName: string;
}
function GreetingUser(props:GreetingProps){
    

      const valids = <h2 className = "welcome">Welcome to Jimma University {props.studentName}</h2>;
      const invalid =  <h2 className ="invalid">Please enter a valid student name!</h2>;
       return(props.isEnteredSchool? valids : invalid )
}


export default GreetingUser