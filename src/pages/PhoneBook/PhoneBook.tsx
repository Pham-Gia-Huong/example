import React, { ChangeEvent, FormEvent, useMemo, useState } from "react";
import './PhoneBook.scss';

type Contact = {
  id: string;
  firstName: string;
  lastName: string;
  phone: string;
};

type FormValues = Omit<Contact, "id">;

const INITIAL_FORM_VALUES: FormValues = {
  firstName: "",
  lastName: "",
  phone: "",
};

const FORM_FIELDS = [
  {
    label: "First Name",
    id: "firstName" as keyof FormValues,
    placeHolder: "Enter first name",
  },
  {
    label: "Last Name",
    id: "lastName" as keyof FormValues,
    placeHolder: "Enter last name",
  },
  {
    label: "Phone Number",
    id: "phone" as keyof FormValues,
    type: "number",
    placeHolder: "Enter phone number",
  },
];

const COLUMNS = [
  {
    key: "firstName" as keyof Contact,
    label: "First Name",
  },
  {
    key: "lastName" as keyof Contact,
    label: "Last Name",
  },
  {
    key: "phone" as keyof Contact,
    label: "Phone Number",
  },
];

const PhoneBook = () => {
  const [formValues, setFormValues] = useState<FormValues>(INITIAL_FORM_VALUES);
  const [contacts, setContacts] = useState<Contact[]>([]);

  // sorted
  const sortedContracts = useMemo(() => {
    return contacts?.sort((a, b) => a.lastName.toLowerCase()?.localeCompare(b.lastName.toLowerCase()));
  }, [contacts]);

  const trimFormValues = (formValues: FormValues): FormValues => {
    return Object.entries(formValues).reduce((result, [key, value]) => {
      return {
        ...result,
        [key]: value.trim(),
      };
    }, {} as FormValues);
  };

  const isFormEmpty = (formValues: FormValues) => {
    return Object.values(formValues).some((value) => !value);
  };

  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    setFormValues({
      ...formValues,
      [e.target.name]: e.target.value,
    });
  };

  const handleFormSubmit = (e: FormEvent) => {
    e.preventDefault();

    if (isFormEmpty(formValues)) {
      alert("Please fill all fields");
      return;
    }

    const newContact = {
      id: new Date().toString(),
      ...trimFormValues(formValues),
    };
    setContacts((prev) => [...prev, newContact]);

    setFormValues(INITIAL_FORM_VALUES);
  };

  return (
    <div className="phone-book">
      <h1>Phone Book</h1>

      <section className="form-section">
        <h2>Add new contract</h2>

        <form className="contact-form" onSubmit={handleFormSubmit}>
          {FORM_FIELDS.map((field) => (
            <div className="form-field" key={field.id}>
              <label htmlFor={field.id}>{field.label}</label>
              <input id={field.id} name={field.id} type={field.type || "text"} value={formValues[field.id]} placeholder={field.placeHolder} onChange={handleInputChange} />
            </div>
          ))}

          <button>Add Contact</button>
        </form>
      </section>

      <section className="contracts-section">
        <h2>Contracts ({sortedContracts.length})</h2>
        {sortedContracts.length === 0 ? (
          <span>No Contracts</span>
        ) : (
          <div className="table-wrapper">
            <table className="contracts-table">
              <thead>
                {COLUMNS.map((column) => (
                  <th key={column.key}>{column.label}</th>
                ))}
              </thead>

              <tbody>
                {sortedContracts.map((contact) => (
                  <tr key={contact.id}>
                    {COLUMNS.map((column) => (
                      <td key={column.key}>{contact[column.key]}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
};

export default PhoneBook;
