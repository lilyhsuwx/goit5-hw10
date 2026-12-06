import { Component } from "react";
import ContactItem from './ContactItem'
import { nanoid } from "nanoid";

class ContactList extends Component{

    render(){

        const {userData, onDelete} = this.props

        return(
            <>
                <ul>{userData.map((contacts) => {
                    return(
                        <ContactItem key={contacts.id} onDelete={onDelete} contacts={contacts} />
                    )

                })}</ul>
            </>
        )
    }
}

export default ContactList