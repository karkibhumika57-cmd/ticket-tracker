import { useState } from "react";

function CreateTicket(props) {

    const [title, setTitle] = useState("");
    const [status, setStatus] = useState("");

function handleCreateTicket() {
if(title === "" || status === ""){
    alert("Please fill in all fields");
    return;
}
  const newTicket = {
    id: Date.now(),
    title: title,
    status: status
    
    
  };

  props.onAddTicket(newTicket); // this will pass data to App.js
   setTitle("");
  setStatus("");

}
    return (
        <div className="form-container">

            <h1>Create Ticket</h1>

            <input
                type="text"
                placeholder="Enter Title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
            />

            <br />
            <br />

            <input
                type="text"
                placeholder="Enter Status"
                value={status}
                onChange={(e)=>setStatus(e.target.value)}
            />
        <button onClick={handleCreateTicket}>Create Ticket</button>
        </div>
    );
}

export default CreateTicket;