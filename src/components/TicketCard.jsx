function TicketCard(props){
    return(
        <div className="ticket-card">
            <h2>{props.title}</h2>
            <p>{props.status}</p>
            <button onClick={() => props.onDelete(props.id)}>
   Delete
</button>

        </div>
    )
}

export default TicketCard;