import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Register(){
  const [email,setEmail]=useState("");
  const [password,setPassword]=useState("");
  const nav=useNavigate();

  const register = async ()=>{
    await axios.post("http://localhost:5000/api/auth/register",{email,password});
    nav("/");
  };

  return(
    <div className="container">
      <h2>Register</h2>
      <input placeholder="Email" onChange={e=>setEmail(e.target.value)} />
      <input type="password" placeholder="Password" onChange={e=>setPassword(e.target.value)} />
      <button onClick={register}>Register</button>
    </div>
  );
}
