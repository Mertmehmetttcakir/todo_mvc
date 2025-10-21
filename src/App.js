import React, { useEffect, useState } from 'react';
import './App.css';
import TodoFooter from './components/TodoFooter';
import TodoHeader from './components/TodoHeader';
import TodoList from './components/TodoList';

function App() {
  // State tanımlamaları
  // LocalStorage'dan kaydedilen todo'ları yükle (sayfa ilk açıldığında) yoksa boş array döner
  const [todos, setTodos] = useState(() => {
    const savedTodos = localStorage.getItem('todos');
    if (savedTodos) { 
      return JSON.parse(savedTodos);  
    }  
  });  
  
  const [filter, setFilter] = useState('all'); // Aktif filtreyi tutar (all, active, completed) baslangicta all gosteririz

  // Todo'lar her değiştiğinde LocalStorage'a kaydet
  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos)); // Objeyi JSON string'e çevir
  }, [todos]); // [todos] = todos her değiştiğinde çalışır

  // Yeni todo ekleme
  const addTodo = (text) => {
    const newTodo = {
      id: Date.now(), // Benzersiz ID için timestamp kullanıyoruz
      text: text,
      completed: false
    };
    setTodos([...todos, newTodo]); // Mevcut todos'a yeni todo'yu ekle
  };

  // Todo'yu tamamla/tamamlamayı kaldır
  const toggleTodo = (id) => { // ID'si eşleşen todo'nun completed state'ini tersine çevirir (checkbox)
    setTodos(
      todos.map(todo =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo // ID'si eşleşen todo'nun completed state'ini tersine çevirir
      ) 
    );
  };

  // Todo silme
  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id)); // ID'si eşleşmeyenleri tut eslestigi todo'yu siler
  };

  // Todo düzenleme
  const editTodo = (id, newText) => {
    setTodos(
      todos.map(todo =>
        todo.id === id ? { ...todo, text: newText } : todo // ID'si eşleşen todo'nun text'ini günceller
      )
    );
  };

  // Tümünü tamamla/tamamlamayı kaldır
  const toggleAll = () => {
    const allCompleted = todos.every(todo => todo.completed);
    setTodos(
      todos.map(todo => ({ ...todo, completed: !allCompleted }))
    );
  };

  // Tamamlananları temizle
  const clearCompleted = () => {
    setTodos(todos.filter(todo => !todo.completed)); // Tamamlanmayanları tut
  };

  // Filtreleme: Hangi todo'lar gösterilecek?
  const getFilteredTodos = () => {
    switch (filter) {
      case 'active':
        return todos.filter(todo => !todo.completed);
      case 'completed':
        return todos.filter(todo => todo.completed);
      default:
        return todos; // 'all' durumunda tümünü göster
    }
  };

  // Hesaplamalar
  const filteredTodos = getFilteredTodos();
  const activeCount = todos.filter(todo => !todo.completed).length;
  const completedCount = todos.filter(todo => todo.completed).length;

  return (
    <div className="todoapp">
      <TodoHeader onAddTodo={addTodo} />
      
      {todos.length > 0 && ( // kosullu render yapilir, todo'lar varsa liste gosterilir
        <TodoList
          todos={filteredTodos}  // todos propsundan filteredTodos degeri gonderilir
          onToggle={toggleTodo} 
          onDelete={deleteTodo}
          onEdit={editTodo}
          onToggleAll={toggleAll}
        /> // Todo yoksa liste ve footer'ı göstermeye gerek yok Sadece input gösterilir
      )}
      
      {todos.length > 0 && (
        <TodoFooter
          activeCount={activeCount}
          completedCount={completedCount}
          filter={filter}
          onFilterChange={setFilter}
          onClearCompleted={clearCompleted}
        />
      )}
    </div>
  );
}

export default App;
