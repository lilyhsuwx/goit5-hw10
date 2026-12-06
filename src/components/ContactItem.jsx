import { Component } from "react";

class ContactItem extends Component{

    render(){

        const {contacts, onDelete} = this.props

        return(
            <>
                <li>
                    <h2>{contacts.name}</h2>
                    <p>{contacts.number}</p>
                    <button onClick={() => onDelete(contacts.id)} type="button">Delete</button>
                </li>
            </>
        )
    }
}

export default ContactItem