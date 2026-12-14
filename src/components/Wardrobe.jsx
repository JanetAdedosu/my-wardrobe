

import { useState } from "react";
import "./Wardrobe.css";

const categories = [
  "All",
  "Tops",
  "Bottoms",
  "Dresses",
  "Shoes",
  "Bags",
  "Accessories"
];

function Wardrobe() {
  const [isOpen, setIsOpen] = useState(false);
  const [category, setCategory] = useState("All");

  const [clothes, setClothes] = useState([]);
  const [name, setName] = useState("");
  const [itemCategory, setItemCategory] = useState("Tops");
  const [image, setImage] = useState(null);

  function handleImageUpload(event) {
    const file = event.target.files[0];

    if (!file) return;

    const reader = new FileReader();

    reader.onload = () => {
      setImage(reader.result);
    };

    reader.readAsDataURL(file);
  }

  function addClothingItem() {
    if (!name.trim() || !image) {
      alert("Please add a name and photo!");
      return;
    }

    const newItem = {
      id: crypto.randomUUID(),
      name: name.trim(),
      category: itemCategory,
      image: image
    };

    setClothes(previous => [...previous, newItem]);

    setName("");
    setItemCategory("Tops");
    setImage(null);
    setCategory("All");
  }

  const visibleClothes = clothes.filter(
    item =>
      category === "All" || item.category === category
  );

  return (
    <section className="wardrobe-section">
      <h2>My Closet ♡</h2>
      <p>Welcome to your digital wardrobe!</p>

      <div className="wardrobe-display">
        <img
          src={
            isOpen
              ? "/images/wardrobe-open.png"
              : "/images/wardrobe-closed.png"
          }
          alt={isOpen ? "Open wardrobe" : "Closed wardrobe"}
          className="wardrobe-image"
        />
      </div>

      <button
        className="wardrobe-button"
        onClick={() => setIsOpen(previous => !previous)}
      >
        {isOpen ? "Close Wardrobe" : "Open Wardrobe"}
      </button>

      {isOpen && (
        <div className="closet-contents">
          <h3>Add Something Cute ♡</h3>

          <div className="add-item-form">
            <input
              type="text"
              placeholder="Clothing name"
              value={name}
              onChange={event => setName(event.target.value)}
            />

            <select
              value={itemCategory}
              onChange={event =>
                setItemCategory(event.target.value)
              }
            >
              {categories
                .filter(item => item !== "All")
                .map(item => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
            </select>

            <input
              type="file"
              accept="image/*"
              onChange={handleImageUpload}
            />

            {image && (
              <img
                src={image}
                alt="Clothing preview"
                className="upload-preview"
              />
            )}

            <button onClick={addClothingItem}>
              + Add to My Closet
            </button>
          </div>

          <h3>Explore My Clothes ♡</h3>

          <div className="category-buttons">
            {categories.map(item => (
              <button
                key={item}
                className={category === item ? "active" : ""}
                onClick={() => setCategory(item)}
              >
                {item}
              </button>
            ))}
          </div>

          <div className="clothing-grid">
            {visibleClothes.map(item => (
              <div className="clothing-card" key={item.id}>
                <img src={item.image} alt={item.name} />
                <h4>{item.name}</h4>
                <p>{item.category}</p>
              </div>
            ))}
          </div>

          {visibleClothes.length === 0 && (
            <p>No clothes in this category yet ♡</p>
          )}
        </div>
      )}
    </section>
  );
}

export default Wardrobe;
