import React, { useState, useEffect } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';

const ContactManager = () => {
  // Load contacts from localStorage on initialization, default to empty array if none exist
  const [contacts, setContacts] = useState(() => {
    const savedContacts = localStorage.getItem('prodigy_contacts');
    return savedContacts ? JSON.parse(savedContacts) : [];
  });

  // Form Field State
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  
  // Tracking State for Editing
  const [editId, setEditId] = useState(null);

  // Sync state with localStorage whenever the contacts array changes
  useEffect(() => {
    localStorage.setItem('prodigy_contacts', JSON.stringify(contacts));
  }, [contacts]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name.trim() || !phone.trim() || !email.trim()) {
      alert('Please fill out all fields.');
      return;
    }

    if (editId !== null) {
      // Editing an existing contact
      setContacts(contacts.map(contact => 
        contact.id === editId ? { ...contact, name, phone, email } : contact
      ));
      setEditId(null);
    } else {
      // Creating a brand new contact
      const newContact = {
        id: Date.now(), // Simple unique ID generation
        name,
        phone,
        email
      };
      setContacts([...contacts, newContact]);
    }

    // Reset Form Fields
    setName('');
    setPhone('');
    setEmail('');
  };

  const startEdit = (contact) => {
    setEditId(contact.id);
    setName(contact.name);
    setPhone(contact.phone);
    setEmail(contact.email);
  };

  const deleteContact = (id) => {
    if (window.confirm('Are you sure you want to delete this contact?')) {
      setContacts(contacts.filter(contact => contact.id !== id));
      // Reset form if the contact currently being edited is deleted
      if (editId === id) {
        setEditId(null);
        setName('');
        setPhone('');
        setEmail('');
      }
    }
  };

  const cancelEdit = () => {
    setEditId(null);
    setName('');
    setPhone('');
    setEmail('');
  };

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-10 text-center mb-4">
          <h2 className="fw-bold text-primary">Contact Hub</h2>
          <p className="text-light">Task 03 - Complete CRUD Application (Create, Read, Update, Delete)</p>
        </div>
      </div>

      <div className="row g-4 justify-content-center">
        {/* Left Side: Dynamic Form Panel */}
        <div className="col-md-4">
          <div className="card shadow-sm p-4 border-0" style={{ borderRadius: '15px' }}>
            <h5 className="fw-bold mb-3 text-secondary">
              {editId !== null ? '✍️ Modify Contact' : '➕ Add New Contact'}
            </h5>
            
            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label small fw-semibold text-muted">Full Name</label>
                <input 
                  type="text" 
                  className="form-control custom-hover-lift" 
                  placeholder="John Doe"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required 
                />
              </div>
              <div className="mb-3">
                <label className="form-label small fw-semibold text-muted">Phone Number</label>
                <input 
                  type="tel" 
                  className="form-control custom-hover-lift" 
                  placeholder="e.g., +91 9876543210"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  required 
                />
              </div>
              <div className="mb-3">
                <label className="form-label small fw-semibold text-muted">Email Address</label>
                <input 
                  type="email" 
                  className="form-control custom-hover-lift" 
                  placeholder="john@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required 
                />
              </div>

              <button type="submit" className={`btn w-100 fw-bold ${editId !== null ? 'btn-warning' : 'btn-primary'}`}>
                {editId !== null ? 'Update Contact' : 'Save Contact'}
              </button>

              {editId !== null && (
                <button type="button" className="btn btn-light w-100 fw-bold mt-2 text-muted border" onClick={cancelEdit}>
                  Cancel Edit
                </button>
              )}
            </form>
          </div>
        </div>

        {/* Right Side: Contact Table Directory */}
        <div className="col-md-8">
          <div className="card shadow-sm p-4 border-0 h-100" style={{ borderRadius: '15px' }}>
            <h5 className="fw-bold mb-3 text-secondary">Contact Directory</h5>
            
            {contacts.length === 0 ? (
              <div className="text-center py-5 border rounded-3 bg-light">
                <p className="text-muted mb-0">No contacts found in persistent storage.</p>
              </div>
            ) : (
              <div className="table-responsive">
                <table className="table table-hover align-middle">
                  <thead className="table-light">
                    <tr>
                      <th scope="col">Name</th>
                      <th scope="col">Phone</th>
                      <th scope="col">Email</th>
                      <th scope="col" className="text-center">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {contacts.map((contact) => (
                      <tr key={contact.id} className={`custom-hover-lift ${editId === contact.id ? 'table-warning' : ''}`}>
                        <td className="fw-semibold">{contact.name}</td>
                        <td>{contact.phone}</td>
                        <td className="text-muted">{contact.email}</td>
                        <td>
                          <div className="d-flex justify-content-center gap-2">
                            <button 
                              className="btn btn-sm btn-outline-secondary" 
                              onClick={() => startEdit(contact)}
                              disabled={editId === contact.id}
                            >
                              Edit
                            </button>
                            <button 
                              className="btn btn-sm btn-outline-danger" 
                              onClick={() => deleteContact(contact.id)}
                            >
                              Delete
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactManager;
