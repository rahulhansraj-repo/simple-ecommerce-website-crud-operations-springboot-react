export default function ProductList({ products, onEdit, onDelete }) {
  return (
    <section>
      <h2>Products</h2>
      <div className="products">
        {products.map((product) => (
          <article key={product.id}>
            <h3>{product.name}</h3>
            <p>{product.description}</p>
            <p>{product.brand} | {product.category}</p>
            <p><b>₹{product.price}</b></p>
            <p>{product.available ? `In stock: ${product.quantity}` : 'Not available'}</p>
            <button onClick={() => onEdit(product)}>Edit</button>
            <button onClick={() => onDelete(product.id)}>Delete</button>
          </article>
        ))}
      </div>
    </section>
  )
}
