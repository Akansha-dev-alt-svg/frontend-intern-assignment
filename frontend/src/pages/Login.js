import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [email,setEmail]=useState("");
  const [password,setPassword]=useState("");
  const nav = useNavigate();

  const login = async () => {
    const res = await axios.post("http://localhost:5000/api/auth/login", {
  email,
  password
});

    localStorage.setItem("token",res.data.token);
    nav("/dashboard");
  };

return (
  <div className="container">
    <h2>Login</h2>

    <input placeholder="Email" onChange={e=>setEmail(e.target.value)} />
    <br/>

    <input type="password" placeholder="Password" onChange={e=>setPassword(e.target.value)} />
    <br/>

    <button onClick={login}>Login</button>

    <p onClick={()=>nav("/register")} style={{cursor:"pointer",color:"blue"}}>
      Create Account
    </p>
  </div>
);

}
