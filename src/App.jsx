const { useState, useRef } = React;

// Q2: toggle the background color using state.
function ToggleButton() {
  const [color, setColor] = useState('red');
  return <button type="button" className="toggle" style={{backgroundColor: color}}
    onClick={() => setColor(previous => previous === 'red' ? 'green' : 'red')}>
    {color === 'red' ? 'Red' : 'Green'} — click to toggle
  </button>;
}

// Q3: use a default prop when the name is omitted.
function WelcomeMessage({name = 'Guest'}) {
  return <p className="message">Hello, {name}!</p>;
}

// Q4: pass a string from parent to child.
function ChildComponent({message}) {
  return <p className="message">{message}</p>;
}
function ParentComponent() {
  return <ChildComponent message="This message was passed from the parent component." />;
}

// Q5: maintain a shopping list in array state.
function ShoppingList() {
  const [items, setItems] = useState([]);
  const [newItem, setNewItem] = useState('');
  const nextId = useRef(1);
  function addItem(event) {
    event.preventDefault();
    const name = newItem.trim();
    if (!name) return;
    const item = {id: nextId.current++, name};
    setItems(previous => [...previous, item]);
    setNewItem('');
  }
  function deleteItem(id) {
    setItems(previous => previous.filter(item => item.id !== id));
  }
  return <div>
    <form onSubmit={addItem} className="shopping-form">
      <label htmlFor="new-item">Shopping item</label>
      <div className="controls">
        <input id="new-item" value={newItem} placeholder="e.g. Milk"
          onChange={event => setNewItem(event.target.value)} maxLength={100} />
        <button type="submit" className="primary" disabled={!newItem.trim()}>Add item</button>
      </div>
    </form>
    <p className="status" aria-live="polite">{items.length === 0 ? 'Your shopping list is empty.' : items.length + ' item' + (items.length === 1 ? '' : 's') + ' in your list.'}</p>
    <ul className="shopping-list" aria-label="Shopping list">
      {items.map(item => <li key={item.id}><span>{item.name}</span>
        <button type="button" className="delete" aria-label={'Delete ' + item.name} onClick={() => deleteItem(item.id)}>Delete</button></li>)}
    </ul>
  </div>;
}

function Exercise({number, title, description, children}) {
  return <section className={'exercise exercise-' + number} aria-labelledby={'question-' + number}>
    <div className="exercise-heading"><span className="number">Q{number}</span><h2 id={'question-' + number}>{title}</h2></div>
    <p className="description">{description}</p><div className="demo">{children}</div>
  </section>;
}

// Q1: App owns the counter state.
function App() {
  const [count, setCount] = useState(0);
  return <>
    <header className="header"><div className="header-inner">
      <p className="eyebrow">Bahria University · Lahore Campus</p>
      <h1>React Assignment 04</h1><p className="subtitle">Web Systems &amp; Technologies</p>
      <div className="student"><span><strong>Jawad Ahmed</strong></span><span>BSIT 4-A</span><span>Department of Computer Science</span></div>
    </div></header>
    <main className="main"><div className="intro"><h2>State &amp; props</h2><p>Five interactive exercises demonstrating React fundamentals.</p></div>
      <div className="grid">
        <Exercise number={1} title="Counter application" description="Increment or decrement a value held in App state.">
          <output className="count" aria-live="polite" aria-label="Counter value">{count}</output>
          <div className="controls counter-controls"><button type="button" onClick={() => setCount(previous => previous - 1)}>− Decrement</button>
          <button type="button" className="primary" onClick={() => setCount(previous => previous + 1)}>+ Increment</button></div>
        </Exercise>
        <Exercise number={2} title="Toggle button" description="Switch the button background between red and green with useState."><ToggleButton /></Exercise>
        <Exercise number={3} title="Welcome message" description="Render a name prop and demonstrate the default value when it is omitted.">
          <span className="example-label">With name prop</span><WelcomeMessage name="Jawad Ahmed" />
          <span className="example-label">Without name prop</span><WelcomeMessage />
        </Exercise>
        <Exercise number={4} title="Parent and child" description="Pass a string from ParentComponent to ChildComponent using props.">
          <div className="flow"><span>ParentComponent</span><span aria-hidden="true">→</span><span>ChildComponent</span></div><ParentComponent />
        </Exercise>
        <Exercise number={5} title="Shopping list" description="Add and delete shopping items stored in an array in state."><ShoppingList /></Exercise>
      </div>
    </main><footer>Jawad Ahmed · BSIT 4-A · Assignment 4</footer>
  </>;
}
ReactDOM.createRoot(document.getElementById('root')).render(<App />);
