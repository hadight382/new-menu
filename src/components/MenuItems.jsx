import { useState } from "react";

function MenuItems({ items, categories }) {

  const [selectedImage, setSelectedImage] = useState(null);

  return (
    <div>

      {categories.map((category, i) => {

        const newItems = items.filter(
          (item) => item.category === category
        );

        if (newItems.length === 0) return null;

        return (
          <div key={i} className="category-block">

            <header className="header-category">
              {category}
            </header>

            <div className="menu-container">

              {newItems.map((item) => {

                const {
                  id,
                  title,
                  price,
                  img,
                  desc,
                } = item;

                return (
                  <section
                    className="menu-item"
                    key={id}
                  >

                    <img
                      src={img}
                      alt={title}
                      onClick={() =>
                        setSelectedImage(img)
                      }
                    />

                    <div className="item-info">

                      <div>
                        <div className="item-title">
                          {title}
                        </div>

                        <div className="item-desc">
                          {desc}
                        </div>
                      </div>

                      <div>
                        <p className="price">
                          {price} تومان
                        </p>
                      </div>

                    </div>
                  </section>
                );
              })}

            </div>
          </div>
        );
      })}

      {selectedImage && (
        <div
          className="image-modal"
          onClick={() => setSelectedImage(null)}
        >
          <img
            src={selectedImage}
            alt="preview"
            className="modal-image"
          />
        </div>
      )}

    </div>
  );
}

export default MenuItems;
