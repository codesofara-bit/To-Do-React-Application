import './Modal.css'
export default function DeleteModal({closeModal,deleteTask,taskId}){
    return (
        <div className="modalBackground">
            <div className="modalContainer">
                <div className="title">
                    <h2>Delete Task</h2>
                </div>
                <div className="body">
                    <p>Are you sure you want to delete the task? This action cannot be undone!</p>
                </div>
                <div className="footer">
                    <button onClick={()=>{deleteTask(taskId);closeModal(false)}}>Yes</button>
                    <button onClick={()=>closeModal(false)}>No</button>
                </div>
            </div>
        </div>
    )
}