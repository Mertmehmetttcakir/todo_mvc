import React from 'react';
import TodoItem from './TodoItem';

function TodoList({ todos, onToggle, onDelete, onEdit, onToggleAll }) {
  const allCompleted = todos.length > 0 && todos.every(todo => todo.completed); // Tüm todos'un tamamlandığını kontrol eder

  return (
    <section className="main">
      <input
        id="toggle-all"
        className="toggle-all"
        type="checkbox"
        checked={allCompleted} 
        onChange={onToggleAll} // Tüm todos'un tamamlandığında checkbox'ın checked olması için state'i true yapar
      />
      <label htmlFor="toggle-all">
        Mark all as complete
      </label>

      <ul className="todo-list">
        {todos.map(todo => (
          <TodoItem
            key={todo.id}
            todo={todo}
            onToggle={onToggle} // Todo'nun tamamlandığında checkbox'ın checked olması için state'i true yapar
            onDelete={onDelete} // Todo'yı siler
            onEdit={onEdit} // Todo'nun düzenlenen değerini günceller
          />
        ))}
      </ul>
    </section>
  );
}

export default TodoList;

