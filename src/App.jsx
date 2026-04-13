import { useEffect, useState } from "react"
import { FaCalendar, FaTrash } from 'react-icons/fa'
import './App.css'
import { FaPen } from "react-icons/fa6"
import DeleteModal from "./components/DeleteModal"
import DeadlineModal from "./components/DeadlineModal"
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function App(){

  const [input,setInput]=useState("")
  const [idCount,setIdCount]=useState(101)
  const [task,setTask]=useState([])
  const [deleteModal,setDeleteModal]=useState(false)
  const [deadlineModal,setDeadlineModal]=useState(false)
  const [selectedTaskId,setSelectedTaskId]=useState()
  const [deadline,setDeadline]=useState()
  const [editingTaskId,setEditingTaskId]=useState(null)
  const [editInput,setEditInput]=useState("")

  const getValue=(e)=>{
    setInput(e.target.value)
  }

  const getDeadline=(e)=>{
    setDeadline(e.target.value)
  }
  const getEditInput=(e)=>{
    setEditInput(e.target.value)
  }
  const addDeadline=(id)=>{
    setTask(prev=>prev.map((val)=>val.id===id?{...val,deadline:deadline}:val))
    setDeadline("")
  }

  const addTask=()=>{
    const trimmedInput=input.trim()
    if(trimmedInput===""){
      return
    }
    setTask(prev=>[...prev,{id:idCount,taskName:trimmedInput,isDone:false}])
    setIdCount(prev=>prev+1)
    setInput("")
  }

  const deleteTask=(id)=>{
    setTask(prev=>prev.filter((val)=>val.id!==id))
  }

  const checkTask=(id)=>{
    setTask(prev=>prev.map((val)=>val.id===id?{...val,isDone:!val.isDone}:val))
  }

  const editTask=(id)=>{
    const trimmedName=editInput.trim()
    if(trimmedName===""){
      return
    }
    setTask(prev=>prev.map(val=>val.id===id?{...val,taskName:trimmedName}:val))
    setEditingTaskId(null)
    setEditInput("")
  }

  useEffect(() => {
    const today = new Date();
    today.setHours(0,0,0,0);

    task.forEach(val => {
      if (val.deadline && !val.isDone) {
        const taskDate = new Date(val.deadline);
        if (taskDate < today) {
          toast.warn(`"${val.taskName}" is overdue!`, {
            toastId: val.id  // prevents duplicate toasts
          });
        }
      }
    });
  }, [task]);

  return (
    <>
      <div className="wholeContainer">
        <h1>To-Do List</h1>
        <div className="inputSection">
          <input type="text" value={input} onChange={getValue}/>
          <button onClick={addTask}>Add</button>
        </div>
        {task.map((val)=>{
          const today = new Date();
          today.setHours(0,0,0,0);
          const taskDate = val.deadline ? new Date(val.deadline) : null;
          const isOverdue =taskDate && taskDate < today && !val.isDone;
          return (
            <div key={val.id} className="taskDiv">

              {editingTaskId===val.id?
              (<>
              <input type='text' value={editInput} onChange={getEditInput}/>
              <button onClick={()=>{editTask(val.id)}}>Save</button>
              <button onClick={()=>setEditingTaskId(null)}>Cancel</button>
              </>)
              :(<>
              <div className="leftSection">
                <input type="checkbox" checked={val.isDone} onChange={()=>checkTask(val.id)}/>
                <div className="nameAnddate">
                  <p className={val.isDone?"doneTask":""}>{val.taskName}</p>
                  {val.deadline && <small style={{color:"gray"}}>{new Date(val.deadline).toLocaleDateString()}</small>}
                </div>
              </div>
              <div className="buttons">
                <button onClick={()=>{setDeadlineModal(true);setSelectedTaskId(val.id)}}><FaCalendar /></button>
                <button onClick={()=>{setEditingTaskId(val.id);setEditInput(val.taskName)}}><FaPen/></button>
                <button onClick={()=>{setDeleteModal(true);setSelectedTaskId(val.id)}}><FaTrash /></button>
              </div>
              </>)
              }

            </div>
          )
        })}
      </div>
      {deleteModal && <DeleteModal closeModal={setDeleteModal} deleteTask={deleteTask} taskId={selectedTaskId}/>}
      {deadlineModal && <DeadlineModal closeModal={setDeadlineModal} getDD={getDeadline} DD={deadline} taskId={selectedTaskId} addDD={addDeadline}/>}
      <ToastContainer position="top-right" autoClose={3000} />
    </>
  )
}