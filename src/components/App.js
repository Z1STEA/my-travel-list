
import { useState } from "react";

import Logo from "./Logo";
import Form from "./Form";
import PackingList from "./PackingList";
import Stats from "./Stats";

// Initial packing items
const initialItems = [
  { id: 1, description: "Shirt", quantity: 5, packed: false },
  { id: 2, description: "Pants", quantity: 2, packed: false },
];

function App() {
  const [items, setItems] = useState(initialItems);

  // Add a new item
  function handleAddItems(newItem) {
    setItems(function (previousItems) {
      return [...previousItems, newItem];
    });
  }

  // Delete an item
  function handleDeleteItem(id) {
    setItems(function (previousItems) {
      return previousItems.filter(function (item) {
        return item.id !== id;
      });
    });
  }

  // Update packed status
  function handleUpdateItem(id) {
    setItems(function (previousItems) {
      return previousItems.map(function (item) {
        if (item.id === id) {
          return { ...item, packed: !item.packed };
        }

        return item;
      });
    });
  }

  return (
    <div className="app">
      <Logo />

      <Form onAddItems={handleAddItems} />

      <PackingList
        items={items}
        onDeleteItem={handleDeleteItem}
        onUpdateItem={handleUpdateItem}
      />

      <Stats items={items} />
    </div>
  );
}

export default App;
