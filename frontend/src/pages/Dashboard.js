import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Dashboard(){
  const nav = useNavigate();
  const [tasks,setTasks] = useState([]);
  const [title,setTitle] = useState("");

  const token = localStorage.getItem("token");

  useEffect(()=>{
    if(!token) nav("/");

    fetchTasks();
  },[]);

  const fetchTasks = async ()=>{
    const res = await axios.get("http://localhost:5000/api/tasks",{
      headers:{
        Authorization:`Bearer ${token}`
      }
    });
    setTasks(res.data);
  };

  const addTask = async ()=>{
    await axios.post("http://localhost:5000/api/tasks",{title},{
      headers:{
        Authorization:`Bearer ${token}`
      }
    });
    fetchTasks();
  };

  const deleteTask = async (id)=>{
    await axios.delete(`http://localhost:5000/api/tasks/${id}`,{
      headers:{
        Authorization:`Bearer ${token}`
      }
    });
    fetchTasks();
  };

  return (
    <div className="container">
      <h1>Dashboard</h1>

      <input placeholder="New Task" onChange={e=>setTitle(e.target.value)} />
      <button onClick={addTask}>Add</button>

      {tasks.map(t=>(
        <div className="task" key={t._id}>
          {t.title}
          <button onClick={()=>deleteTask(t._id)}>X</button>
        </div>
      ))}

      <br/>

      <button onClick={()=>{
        localStorage.clear();
        nav("/");
      }}>Logout</button>
    </div>
  );
}
