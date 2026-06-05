function Categories({categories,filterItems,selectedCategory}) {
  return (
    <div className="btn-category">
      {
        categories.map((category, index) => {
          return(
            <button key={index} className={selectedCategory === category ? "active" : "filter-btn"} onClick={() => filterItems(category)}>{category}</button>
          )
        })
      }
    </div>
  )
}

export default Categories