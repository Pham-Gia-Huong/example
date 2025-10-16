import React, { useState, useMemo } from 'react';
import './PhoneBook.scss';

// ============ TYPES ============
type Contact = {
  id: string;
  firstName: string;
  lastName: string;
  phone: string;
};

type FormData = Omit<Contact, 'id'>;

// ============ CONSTANTS ============
const INITIAL_FORM_DATA: FormData = {
  firstName: '',
  lastName: '',
  phone: '',
};

const FORM_FIELDS = [
  { 
    id: 'firstName', 
    label: 'First Name', 
    type: 'text', 
    name: 'firstName' as keyof FormData,
    placeholder: 'Enter first name' 
  },
  { 
    id: 'lastName', 
    label: 'Last Name', 
    type: 'text', 
    name: 'lastName' as keyof FormData,
    placeholder: 'Enter last name' 
  },
  { 
    id: 'phone', 
    label: 'Phone Number', 
    type: 'tel', 
    name: 'phone' as keyof FormData,
    placeholder: 'Enter phone number' 
  },
] as const;

const TABLE_COLUMNS = [
  { key: 'firstName' as keyof Contact, label: 'First Name' },
  { key: 'lastName' as keyof Contact, label: 'Last Name' },
  { key: 'phone' as keyof Contact, label: 'Phone Number' },
] as const;

const PhoneBook = () => {
  // ============ STATE ============
  const [formData, setFormData] = useState<FormData>(INITIAL_FORM_DATA);
  const [contacts, setContacts] = useState<Contact[]>([]);

  // ============ DERIVED STATE ============
  // Sort contacts by last name (alphabetically)
  const sortedContacts = useMemo(() => {
    return [...contacts].sort((a, b) => 
      a.lastName.toLowerCase().localeCompare(b.lastName.toLowerCase())
    );
  }, [contacts]);

  // ============ HELPERS ============
  const trimFormData = (data: FormData): FormData => {
    return Object.entries(data).reduce((acc, [key, value]) => ({
      ...acc,
      [key]: value.trim()
    }), {} as FormData);
  };

  const isFormValid = (): boolean => {
    return Object.values(formData).every(value => value.trim() !== '');
  };

  // ============ EVENT HANDLERS ============
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Validate before submit
    if (!isFormValid()) {
      alert('Please fill in all fields');
      return;
    }

    // Create new contact
    const newContact: Contact = {
      id: Date.now().toString(),
      ...trimFormData(formData),
    };

    // Add to contacts
    setContacts(prev => [...prev, newContact]);

    // Reset form
    setFormData(INITIAL_FORM_DATA);
  };

  return (
    <div className="phone-book">
      <h1>Phone Book</h1>

      {/* Form Section */}
      <section className="form-section">
        <h2>Add New Contact</h2>
        
        <form className="contact-form" onSubmit={handleSubmit}>
          {FORM_FIELDS.map(field => (
            <div key={field.id} className="form-group">
              <label htmlFor={field.id}>{field.label}</label>
              <input
                id={field.id}
                type={field.type}
                name={field.name}
                value={formData[field.name]}
                onChange={handleInputChange}
                placeholder={field.placeholder}
              />
            </div>
          ))}

          <button type="submit" className="btn-submit">
            Add Contact
          </button>
        </form>
      </section>

      {/* Contacts Table Section */}
      <section className="contacts-section">
        <h2>Contacts ({sortedContacts.length})</h2>

        {sortedContacts.length === 0 ? (
          <p className="no-contacts">No contacts yet. Add your first contact above!</p>
        ) : (
          <table className="contacts-table">
            <thead>
              <tr>
                {TABLE_COLUMNS.map(column => (
                  <th key={column.key}>{column.label}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {sortedContacts.map((contact) => (
                <tr key={contact.id}>
                  {TABLE_COLUMNS.map(column => (
                    <td key={column.key}>{contact[column.key]}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>
    </div>
  );
};

export default PhoneBook;