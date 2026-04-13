import './Modal.css'
export default function DeadlineModal({closeModal,DD,getDD,addDD,taskId}){
    return (
        <div className="modalBackground">
            <div className="modalContainer">
                <div className="title">
                    <h2>Set Deadline for the Task</h2>
                </div>
                <div className="body">

                    <label>Deadline</label>
                    <input type='date' value={DD} onChange={getDD}/>

                </div>
                <div className="footer">
                    <button onClick={()=>{addDD(taskId);closeModal(false);}}>Set</button>
                    <button onClick={()=>closeModal(false)}>Cancel</button>
                </div>
            </div>
        </div>
    )
}