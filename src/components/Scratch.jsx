import React, { useState } from 'react';

function MyComponent() {
  const [items, setItems] = useState(['item1', 'item2']);
  const [newItemText, setNewItemText] = useState('');

  const handleAddItem = () => {
    if (newItemText.trim() !== '') {
      // Create a new array by spreading the old array and adding the new item
      setItems([...items, newItemText]);
      setNewItemText(''); // Clear the input field
    }
  };

  return (
    <div>
      <ul>
        {items.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
      <input
        type="text"
        value={newItemText}
        onChange={(e) => setNewItemText(e.target.value)}
        placeholder="Enter new item"
      />
      <button onClick={handleAddItem}>Add Item</button>
    </div>
  );
}

export default MyComponent;