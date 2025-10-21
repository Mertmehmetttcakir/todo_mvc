import React, { useState } from 'react';

function TodoItem({ todo, onToggle, onDelete, onEdit }) {
  const [isEditing, setIsEditing] = useState(false); // Todo'nun düzenleme modunda olup olmadığını kontrol eder
  const [editValue, setEditValue] = useState(todo.text); // Todo'nun düzenlenen değerini tutar

  const handleDoubleClick = () => {
    setIsEditing(true); // Todo'nun düzenleme moduna geçmesi için state'i true yapar
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmedValue = editValue.trim(); // Boşlukları temizler
    
    if (trimmedValue) {
      onEdit(todo.id, trimmedValue); // Todo'nun düzenlenen değerini günceller
      setIsEditing(false); // Todo'nun düzenleme modundan çıkması için state'i false yapar
    } else {
      // Eğer boşsa todo'yu sil
      onDelete(todo.id);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Escape') {
      // ESC tuşuna basıldığında düzenlemeyi iptal et
      setEditValue(todo.text); // Todo'nun düzenlenen değerini state'ten alır
      setIsEditing(false); // Todo'nun düzenleme modundan çıkması için state'i false yapar
    }
  };

  const handleBlur = () => { 
    // Input'tan çıkıldığında kaydet
    const trimmedValue = editValue.trim(); // Boşlukları temizler
    
    if (trimmedValue) {
      onEdit(todo.id, trimmedValue); // Todo'nun düzenlenen değerini günceller
    } else {
      onDelete(todo.id); // Todo'yı siler
    }
    setIsEditing(false); // Todo'nun düzenleme modundan çıkması için state'i false yapar
  };

  return (
    <li className={`${todo.completed ? 'completed' : ''} ${isEditing ? 'editing' : ''}`}> {/* Todo'nun tamamlandığında completed class'ı eklendiğinde ve düzenleme modunda olduğunda editing class'ı eklendiğinde */}
      <div className="view">
        <input
          className="toggle"
          type="checkbox"
          checked={todo.completed}
          onChange={() => onToggle(todo.id)}
        />
        <label onDoubleClick={handleDoubleClick}>
          {todo.text}
        </label>
        <button 
          className="destroy"
          onClick={() => onDelete(todo.id)}
        ></button>
      </div>
      
      {isEditing && (
        <input
          className="edit"
          value={editValue}
          onChange={(e) => setEditValue(e.target.value)}
          onBlur={handleBlur}
          onKeyDown={handleKeyDown}
          onSubmit={handleSubmit}
          autoFocus
        />
      )}
    </li>
  );
}

export default TodoItem;

