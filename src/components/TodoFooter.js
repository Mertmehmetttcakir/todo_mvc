import React from 'react';

function TodoFooter({ activeCount, completedCount, filter, onFilterChange, onClearCompleted }) {
  const itemWord = activeCount === 1 ? 'item' : 'items'; // Todo'ların sayısını kontrol eder ve item veya items kelimesini döndürür

  return (
    <footer className="footer">
      <span className="todo-count">
        <strong>{activeCount}</strong> {itemWord} left {/* Todo'ların sayısını gösterir */}
      </span>

      <ul className="filters">
        <li>
          <a
            href="#/"
            className={filter === 'all' ? 'selected' : ''} 
            onClick={() => onFilterChange('all')} // Tüm todos'u gösterir
          >
            All
          </a>
        </li>
        <li>
          <a
            href="#/active"
            className={filter === 'active' ? 'selected' : ''}
            onClick={() => onFilterChange('active')} // Aktif todos'u gösterir
          >
            Active
          </a>
        </li>
        <li>
          <a
            href="#/completed"
            className={filter === 'completed' ? 'selected' : ''}
            onClick={() => onFilterChange('completed')} // Tamamlanmış todos'u gösterir
          >
            Completed
          </a>
        </li>
      </ul>

      {completedCount > 0 && (
        <button className="clear-completed" onClick={onClearCompleted}> {/* Tamamlanmış todos'u temizler */}
          Clear completed
        </button>
      )}
    </footer>
  );
}

export default TodoFooter;

