import React, { createContext, useContext, useState } from 'react';

const ContactContext = createContext(null);

export function ContactProvider({ children }) {
  const [prefill, setPrefill] = useState({ subject: '', message: '' });
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = (data) => {
    setPrefill(data);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setPrefill({ subject: '', message: '' });
  };

  return (
    <ContactContext.Provider value={{ prefill, setPrefill, isModalOpen, openModal, closeModal }}>
      {children}
    </ContactContext.Provider>
  );
}

export function useContact() {
  return useContext(ContactContext);
}
