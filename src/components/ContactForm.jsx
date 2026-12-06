import { Component } from "react";
import { nanoid } from "nanoid";

class ContactForm extends Component {
    state = {
        name: "",
        number: "",
    }

    handleChange = (evt) => {
        this.setState({
            [evt.target.name]: evt.target.value
        })
    }

    handleAddContacts = () => {
            const newContact = {
                id: nanoid(5),
                name: this.state.name,
                number: this.state.number,
            }

            this.props.onAddContact(newContact)

            this.setState({
                name: "",
                number: ""
            })
        }

  render() {

    return (
      <>
        <h3>Name</h3>
         <input onChange={this.handleChange}
         value={this.state.name}
          type="text"
          name="name"
          pattern="^[a-zA-Zа-яА-Я]+(([' -][a-zA-Zа-яА-Я ])?[a-zA-Zа-яА-Я]*)*$"
          title="Name may contain only letters, apostrophe, dash and spaces. For example Adrian, Jacob Mercer, Charles de Batz de Castelmore d'Artagnan"
          required/>
        <h3>Number</h3>
          <input onChange={this.handleChange}
          value={this.state.number}
          type="tel"
          name="number"
          pattern="\+?\d{1,4}?[-.\s]?\(?\d{1,3}?\)?[-.\s]?\d{1,4}[-.\s]?\d{1,4}[-.\s]?\d{1,9}"
          title="Phone number must be digits and can contain spaces, dashes, parentheses and can start with +"
          required/>
          <button onClick={this.handleAddContacts} type="button">Add contact</button>
      </>
    );
  }
}

export default ContactForm;
