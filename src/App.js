import { useState } from "react";
import './App.css'; 
import TicketCard from './components/TicketCard';
import CreateTicket from './pages/CreateTicket';

function App() {
  const [tickets, setTickets] = useState([
    { id: 1, title: 'Login Issue', status: 'Open' },
    { id: 2, title: 'Payment Bug', status: 'Resolved' },
    { id: 3, title: 'Server Down', status: 'In Progress' },
  ]);

  function handleAddTicket(newTicket){
    setTickets([...tickets, newTicket]); // this will update the state in App.js
    console.log("App.js received...", newTicket);
  }
  function handleDeleteTicket(id) {

   const updatedTickets = tickets.filter(
      (ticket) => ticket.id !== id
   );

   setTickets(updatedTickets);

}
  return (
    <div>
      <h1>Ticket Tracking System</h1>
      <CreateTicket onAddTicket ={handleAddTicket} />
      {tickets.map(ticket => (
        <TicketCard key={ticket.id}  id={ticket.id} title={ticket.title} status={ticket.status} onDelete={handleDeleteTicket} />
      ))}
    </div>
  )
}

export default App;