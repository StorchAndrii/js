// ==================== ПРАКТИЧНІ ПРИКЛАДИ ТЕСТІВ ====================
// Цей файл містить реальні приклади компонентів та їх тести

// ==================== ПРИКЛАД 1: Counter Component ====================

/*
// Counter.jsx
import React, { useState } from 'react';

export function Counter({ initialCount = 0, step = 1 }) {
  const [count, setCount] = useState(initialCount);

  return (
    <div>
      <h1>Count: {count}</h1>
      <button onClick={() => setCount(count + step)}>Increment</button>
      <button onClick={() => setCount(count - step)}>Decrement</button>
      <button onClick={() => setCount(initialCount)}>Reset</button>
    </div>
  );
}

// Counter.test.jsx
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Counter } from './Counter';

describe('Counter', () => {
  test('рендерить початкове значення', () => {
    render(<Counter initialCount={5} />);
    expect(screen.getByText('Count: 5')).toBeInTheDocument();
  });

  test('збільшує лічильник при натисканні Increment', async () => {
    const user = userEvent.setup();
    render(<Counter />);
    
    const incrementBtn = screen.getByText('Increment');
    await user.click(incrementBtn);
    
    expect(screen.getByText('Count: 1')).toBeInTheDocument();
  });

  test('зменшує лічильник при натисканні Decrement', async () => {
    const user = userEvent.setup();
    render(<Counter initialCount={5} />);
    
    await user.click(screen.getByText('Decrement'));
    
    expect(screen.getByText('Count: 4')).toBeInTheDocument();
  });

  test('скидає лічильник при натисканні Reset', async () => {
    const user = userEvent.setup();
    render(<Counter initialCount={10} />);
    
    await user.click(screen.getByText('Increment'));
    await user.click(screen.getByText('Reset'));
    
    expect(screen.getByText('Count: 10')).toBeInTheDocument();
  });

  test('використовує custom step', async () => {
    const user = userEvent.setup();
    render(<Counter step={5} />);
    
    await user.click(screen.getByText('Increment'));
    
    expect(screen.getByText('Count: 5')).toBeInTheDocument();
  });
});
*/

// ==================== ПРИКЛАД 2: Todo List ====================

/*
// TodoList.jsx
import React, { useState } from 'react';

export function TodoList() {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState('');

  const addTodo = () => {
    if (input.trim()) {
      setTodos([...todos, { id: Date.now(), text: input, completed: false }]);
      setInput('');
    }
  };

  const toggleTodo = (id) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  return (
    <div>
      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyPress={(e) => e.key === 'Enter' && addTodo()}
        placeholder="Add todo"
        aria-label="todo-input"
      />
      <button onClick={addTodo}>Add</button>

      <ul>
        {todos.map(todo => (
          <li key={todo.id}>
            <input
              type="checkbox"
              checked={todo.completed}
              onChange={() => toggleTodo(todo.id)}
              aria-label={`toggle-${todo.text}`}
            />
            <span style={{ textDecoration: todo.completed ? 'line-through' : 'none' }}>
              {todo.text}
            </span>
            <button onClick={() => deleteTodo(todo.id)}>Delete</button>
          </li>
        ))}
      </ul>

      {todos.length > 0 && (
        <p>
          {todos.filter(t => t.completed).length} / {todos.length} completed
        </p>
      )}
    </div>
  );
}

// TodoList.test.jsx
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { TodoList } from './TodoList';

describe('TodoList', () => {
  test('додає нову задачу', async () => {
    const user = userEvent.setup();
    render(<TodoList />);

    const input = screen.getByLabelText('todo-input');
    await user.type(input, 'Buy milk');
    await user.click(screen.getByText('Add'));

    expect(screen.getByText('Buy milk')).toBeInTheDocument();
    expect(input).toHaveValue('');
  });

  test('додає задачу при натисканні Enter', async () => {
    const user = userEvent.setup();
    render(<TodoList />);

    const input = screen.getByLabelText('todo-input');
    await user.type(input, 'Buy eggs{Enter}');

    expect(screen.getByText('Buy eggs')).toBeInTheDocument();
  });

  test('не додає порожню задачу', async () => {
    const user = userEvent.setup();
    render(<TodoList />);

    await user.click(screen.getByText('Add'));

    expect(screen.queryByRole('listitem')).not.toBeInTheDocument();
  });

  test('позначає задачу як виконану', async () => {
    const user = userEvent.setup();
    render(<TodoList />);

    await user.type(screen.getByLabelText('todo-input'), 'Task 1');
    await user.click(screen.getByText('Add'));

    const checkbox = screen.getByLabelText('toggle-Task 1');
    await user.click(checkbox);

    expect(checkbox).toBeChecked();
  });

  test('видаляє задачу', async () => {
    const user = userEvent.setup();
    render(<TodoList />);

    await user.type(screen.getByLabelText('todo-input'), 'Task to delete');
    await user.click(screen.getByText('Add'));

    const deleteBtn = screen.getByText('Delete');
    await user.click(deleteBtn);

    expect(screen.queryByText('Task to delete')).not.toBeInTheDocument();
  });

  test('показує правильну статистику виконання', async () => {
    const user = userEvent.setup();
    render(<TodoList />);

    // Додаємо дві задачі
    await user.type(screen.getByLabelText('todo-input'), 'Task 1{Enter}');
    await user.type(screen.getByLabelText('todo-input'), 'Task 2{Enter}');

    // Виконуємо одну
    await user.click(screen.getByLabelText('toggle-Task 1'));

    expect(screen.getByText('1 / 2 completed')).toBeInTheDocument();
  });
});
*/

// ==================== ПРИКЛАД 3: Search with API ====================

/*
// UserSearch.jsx
import React, { useState, useEffect } from 'react';

export function UserSearch() {
  const [query, setQuery] = useState('');
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (query.length < 3) {
      setUsers([]);
      return;
    }

    setLoading(true);
    setError(null);

    fetch(`/api/users?q=${query}`)
      .then(res => {
        if (!res.ok) throw new Error('Search failed');
        return res.json();
      })
      .then(data => {
        setUsers(data);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
  }, [query]);

  return (
    <div>
      <input
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search users (min 3 chars)"
        aria-label="search-input"
      />

      {loading && <div>Loading...</div>}
      {error && <div role="alert">Error: {error}</div>}

      <ul>
        {users.map(user => (
          <li key={user.id}>{user.name}</li>
        ))}
      </ul>

      {query.length > 0 && query.length < 3 && (
        <p>Type at least 3 characters</p>
      )}
    </div>
  );
}

// UserSearch.test.jsx
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { rest } from 'msw';
import { setupServer } from 'msw/node';
import { UserSearch } from './UserSearch';

// Налаштування MSW server
const server = setupServer(
  rest.get('/api/users', (req, res, ctx) => {
    const query = req.url.searchParams.get('q');
    
    const allUsers = [
      { id: 1, name: 'John Doe' },
      { id: 2, name: 'Jane Smith' },
      { id: 3, name: 'Bob Johnson' }
    ];

    const filtered = allUsers.filter(user =>
      user.name.toLowerCase().includes(query.toLowerCase())
    );

    return res(ctx.json(filtered));
  })
);

beforeAll(() => server.listen());
afterEach(() => server.resetHandlers());
afterAll(() => server.close());

describe('UserSearch', () => {
  test('показує підказку для коротких запитів', async () => {
    const user = userEvent.setup();
    render(<UserSearch />);

    await user.type(screen.getByLabelText('search-input'), 'Jo');

    expect(screen.getByText('Type at least 3 characters')).toBeInTheDocument();
  });

  test('шукає користувачів при введенні 3+ символів', async () => {
    const user = userEvent.setup();
    render(<UserSearch />);

    await user.type(screen.getByLabelText('search-input'), 'John');

    expect(screen.getByText('Loading...')).toBeInTheDocument();

    await waitFor(() => {
      expect(screen.getByText('John Doe')).toBeInTheDocument();
    });

    expect(screen.queryByText('Loading...')).not.toBeInTheDocument();
  });

  test('показує помилку при невдалому запиті', async () => {
    server.use(
      rest.get('/api/users', (req, res, ctx) => {
        return res(ctx.status(500));
      })
    );

    const user = userEvent.setup();
    render(<UserSearch />);

    await user.type(screen.getByLabelText('search-input'), 'test');

    await waitFor(() => {
      expect(screen.getByRole('alert')).toHaveTextContent('Error: Search failed');
    });
  });

  test('фільтрує результати на основі запиту', async () => {
    const user = userEvent.setup();
    render(<UserSearch />);

    await user.type(screen.getByLabelText('search-input'), 'Jane');

    await waitFor(() => {
      expect(screen.getByText('Jane Smith')).toBeInTheDocument();
    });

    expect(screen.queryByText('John Doe')).not.toBeInTheDocument();
  });

  test('очищає результати при короткому запиті', async () => {
    const user = userEvent.setup();
    render(<UserSearch />);

    // Спочатку вводимо довгий запит
    const input = screen.getByLabelText('search-input');
    await user.type(input, 'John');

    await waitFor(() => {
      expect(screen.getByText('John Doe')).toBeInTheDocument();
    });

    // Видаляємо символи
    await user.clear(input);
    await user.type(input, 'Jo');

    expect(screen.queryByText('John Doe')).not.toBeInTheDocument();
  });
});
*/

// ==================== ПРИКЛАД 4: Form Validation ====================

/*
// LoginForm.jsx
import React, { useState } from 'react';

export function LoginForm({ onSubmit }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const validate = () => {
    const newErrors = {};

    if (!email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = 'Email is invalid';
    }

    if (!password) {
      newErrors.password = 'Password is required';
    } else if (password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const newErrors = validate();
    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      setSubmitting(true);
      try {
        await onSubmit({ email, password });
      } catch (err) {
        setErrors({ submit: err.message });
      } finally {
        setSubmitting(false);
      }
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <label htmlFor="email">Email</label>
        <input
          id="email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        {errors.email && <span role="alert">{errors.email}</span>}
      </div>

      <div>
        <label htmlFor="password">Password</label>
        <input
          id="password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        {errors.password && <span role="alert">{errors.password}</span>}
      </div>

      {errors.submit && <div role="alert">{errors.submit}</div>}

      <button type="submit" disabled={submitting}>
        {submitting ? 'Logging in...' : 'Login'}
      </button>
    </form>
  );
}

// LoginForm.test.jsx
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { LoginForm } from './LoginForm';

describe('LoginForm', () => {
  test('показує помилки валідації для порожніх полів', async () => {
    const user = userEvent.setup();
    const handleSubmit = jest.fn();
    render(<LoginForm onSubmit={handleSubmit} />);

    await user.click(screen.getByText('Login'));

    expect(screen.getByText('Email is required')).toBeInTheDocument();
    expect(screen.getByText('Password is required')).toBeInTheDocument();
    expect(handleSubmit).not.toHaveBeenCalled();
  });

  test('валідує формат email', async () => {
    const user = userEvent.setup();
    render(<LoginForm onSubmit={jest.fn()} />);

    await user.type(screen.getByLabelText('Email'), 'invalid-email');
    await user.click(screen.getByText('Login'));

    expect(screen.getByText('Email is invalid')).toBeInTheDocument();
  });

  test('валідує довжину пароля', async () => {
    const user = userEvent.setup();
    render(<LoginForm onSubmit={jest.fn()} />);

    await user.type(screen.getByLabelText('Password'), '12345');
    await user.click(screen.getByText('Login'));

    expect(screen.getByText('Password must be at least 6 characters')).toBeInTheDocument();
  });

  test('відправляє форму з валідними даними', async () => {
    const user = userEvent.setup();
    const handleSubmit = jest.fn().mockResolvedValue();
    render(<LoginForm onSubmit={handleSubmit} />);

    await user.type(screen.getByLabelText('Email'), 'test@example.com');
    await user.type(screen.getByLabelText('Password'), 'password123');
    await user.click(screen.getByText('Login'));

    await waitFor(() => {
      expect(handleSubmit).toHaveBeenCalledWith({
        email: 'test@example.com',
        password: 'password123'
      });
    });
  });

  test('показує стан завантаження при відправці', async () => {
    const user = userEvent.setup();
    const handleSubmit = jest.fn(() => new Promise(resolve => setTimeout(resolve, 100)));
    render(<LoginForm onSubmit={handleSubmit} />);

    await user.type(screen.getByLabelText('Email'), 'test@example.com');
    await user.type(screen.getByLabelText('Password'), 'password123');
    await user.click(screen.getByText('Login'));

    expect(screen.getByText('Logging in...')).toBeInTheDocument();
    expect(screen.getByText('Logging in...')).toBeDisabled();

    await waitFor(() => {
      expect(screen.getByText('Login')).toBeInTheDocument();
    });
  });

  test('показує помилку при невдалій відправці', async () => {
    const user = userEvent.setup();
    const handleSubmit = jest.fn().mockRejectedValue(new Error('Invalid credentials'));
    render(<LoginForm onSubmit={handleSubmit} />);

    await user.type(screen.getByLabelText('Email'), 'test@example.com');
    await user.type(screen.getByLabelText('Password'), 'wrongpassword');
    await user.click(screen.getByText('Login'));

    await waitFor(() => {
      expect(screen.getByText('Invalid credentials')).toBeInTheDocument();
    });
  });
});
*/

// ==================== ПРИКЛАД 5: Custom Hook ====================

/*
// useFetch.js
import { useState, useEffect } from 'react';

export function useFetch(url, options = {}) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!url) return;

    const abortController = new AbortController();

    setLoading(true);
    setError(null);

    fetch(url, { ...options, signal: abortController.signal })
      .then(res => {
        if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
        return res.json();
      })
      .then(data => {
        setData(data);
        setLoading(false);
      })
      .catch(err => {
        if (err.name !== 'AbortError') {
          setError(err.message);
          setLoading(false);
        }
      });

    return () => abortController.abort();
  }, [url]);

  return { data, loading, error };
}

// useFetch.test.js
import { renderHook, waitFor } from '@testing-library/react';
import { rest } from 'msw';
import { setupServer } from 'msw/node';
import { useFetch } from './useFetch';

const server = setupServer(
  rest.get('/api/data', (req, res, ctx) => {
    return res(ctx.json({ message: 'Success' }));
  })
);

beforeAll(() => server.listen());
afterEach(() => server.resetHandlers());
afterAll(() => server.close());

describe('useFetch', () => {
  test('завантажує дані успішно', async () => {
    const { result } = renderHook(() => useFetch('/api/data'));

    expect(result.current.loading).toBe(true);
    expect(result.current.data).toBe(null);
    expect(result.current.error).toBe(null);

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    expect(result.current.data).toEqual({ message: 'Success' });
    expect(result.current.error).toBe(null);
  });

  test('обробляє помилки', async () => {
    server.use(
      rest.get('/api/error', (req, res, ctx) => {
        return res(ctx.status(500));
      })
    );

    const { result } = renderHook(() => useFetch('/api/error'));

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    expect(result.current.error).toBeTruthy();
    expect(result.current.data).toBe(null);
  });

  test('не робить запит якщо url порожній', () => {
    const { result } = renderHook(() => useFetch(null));

    expect(result.current.loading).toBe(true);
    expect(result.current.data).toBe(null);
  });

  test('скасовує запит при unmount', async () => {
    const { result, unmount } = renderHook(() => useFetch('/api/data'));

    expect(result.current.loading).toBe(true);

    unmount();

    // Запит був скасований, тому стан не змінюється
    expect(result.current.loading).toBe(true);
  });
});
*/

console.log('Всі приклади готові до використання!');
console.log('Скопіюйте потрібний приклад у ваш проект та адаптуйте під свої потреби.');
