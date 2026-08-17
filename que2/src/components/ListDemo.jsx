function ListDemo() {
  const dishes = [
    { id: 1, name: 'Paneer Butter Masala', price: 220 },
    { id: 2, name: 'Chicken Biryani', price: 260 },
    { id: 3, name: 'Veg Spring Rolls', price: 150 },
    { id: 4, name: 'Masala Dosa', price: 120 },
  ];

  return (
    <div className="p-4">
      <h2>List Rendering Demo</h2>
      <ul className="list-group w-50">
        {dishes.map((dish) => (
          <li key={dish.id} className="list-group-item d-flex justify-content-between">
            <span>{dish.name}</span>
            <span>₹{dish.price}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ListDemo;