import React, { useState } from 'react';


function TodoHeader({ onAddTodo }) {
  const [inputValue, setInputValue] = useState('');

  const handleSubmit = (e) => {
    console.log('Form submitted!');
  console.log('URL before:', window.location.href);
  //  e.preventDefault();
    const trimmedValue = inputValue.trim(); // Boşlukları temizler
    
    if (trimmedValue) {
      onAddTodo(trimmedValue); // Todo ekleme işlemi
      setInputValue(''); // Input alanını temizler
    }
    console.log('URL after:', window.location.href);

  };

  return (
    <header className="header">
      <h1>todos</h1>
      <form onSubmit={handleSubmit}>
        <input
          className="new-todo"
          placeholder="What needs to be done?"
          autoFocus // Input alanına odaklanır (sayfa yüklendiğinde cursor'u input içine yerleştirir)
          value={inputValue} // Input alanının değerini state'ten alır
          onChange={(e) => setInputValue(e.target.value)} // Input değiştiğinde state'i günceller
        />
      </form>
    </header>
  );
}

export default TodoHeader;

