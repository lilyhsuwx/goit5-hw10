import './App.css'
import { Component } from 'react'
import ContactForm from './components/ContactForm'
import ContactList from './components/ContactList'
import Filter from './components/Filter'



class App extends Component{
  state = {
  contacts: [
    {id: 'id-1', name: 'Rosie Simpson', number: '459-12-56'},
    {id: 'id-2', name: 'Hermione Kline', number: '443-89-12'},
    {id: 'id-3', name: 'Eden Clements', number: '645-17-79'},
    {id: 'id-4', name: 'Annie Copeland', number: '227-91-26'},
  ],
  filter: '',
}

  componentDidUpdate(prevProps, prevState) {
    if (prevState.contacts !== this.state.contacts) {
        localStorage.setItem('contacts', JSON.stringify(this.state.contacts));
    }
  }

  componentDidMount() {
    const savedContacts = localStorage.getItem('contacts');

    if (savedContacts) {
        this.setState({contacts: JSON.parse(savedContacts)});
    }
  }

 handleAddContacts = (newContact) => {

   const isDuplicate = this.state.contacts.some((item) =>
        item.name.toLowerCase() === newContact.name.toLowerCase()
    )

    if (isDuplicate) {
        alert("This contact is already in contacts.")
        return
    }

    
        this.setState((prevState) => ({
          contacts: [
                ...prevState.contacts, newContact
          ]
      }))
    }
 

    handleFilterChange = (evt) => {
        this.setState({
            filter: evt.target.value
        })
    }

    handleDelete = (contactID) => {
    this.setState((prevState) => ({
        contacts: prevState.contacts.filter(
            (contacts) => contacts.id !== contactID
        )
    }))
}

  render(){
    const { filter } = this.state;

    const visibleContacts = this.state.contacts.filter((contacts) => contacts.name.toLowerCase().includes(filter.toLowerCase()))

    return(
      <>
        <div>
          <h1>Phonebook</h1>
          <ContactForm onAddContact={this.handleAddContacts}/>

          <h2>Contacts</h2>
          <Filter filter={this.state.filter} onFilterChange={this.handleFilterChange}/>
          <ContactList userData={visibleContacts} onDelete={this.handleDelete}/>
        </div>
      </>
    )
  }
}

export default App
