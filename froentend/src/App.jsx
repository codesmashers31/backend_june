// const newobj = {name:""}
// const new_arr = ["name","number"];
// parse    -  Object -> normal text convert - > https(transfer only text) - >(backeend(Text)) ->express.json() -> Conver to json object
// backend object - res.json() - text send

import { useState } from "react";
import axios from 'axios';

function App(){

  const[user,setUser] = useState({name:"",age:"",password:""});
  
const handlechange = (e)=>{
  // console.log('First',user);
  setUser({...user,[e.target.name]:e.target.value})
  //console.log('Second',user);
  
}


const handlesubmit  = async(e)=>{

e.preventDefault()
try{

const res = await axios.post("http://localhost:5000/api/users/register_user",user)
alert("Succfully register", res.data);

setUser({name:"",age:"",password:""});

}catch(error){
console.error('something error',error);

}


}


return(



<div>
  <h1>User register</h1>
  <form onSubmit={handlesubmit}>
    <input type="text" name="name" onChange={handlechange} value={user.name} placeholder="Enter the name" />
    <input type="text" name="age" onChange={handlechange}  value ={user.age} placeholder="Enter the age"/>
    <input type="text" name="password" onChange={handlechange} value ={user.password}  placeholder="Enter the Password"/>
    <button type="submit">Add User</button>
  </form>
</div>




);





}

export default App;