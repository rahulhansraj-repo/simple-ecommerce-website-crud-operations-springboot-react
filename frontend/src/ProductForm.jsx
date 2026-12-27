export default function ProductForm({ product, setProduct, onSave, onCancel }) {
  function handleChange(event) {
    const { name, value, type, checked } = event.target
    setProduct({ ...product, [name]: type === 'checkbox' ? checked : value })
  }

  return (
    <form onSubmit={onSave}>
      <h2>{product.id ? 'Edit Product' : 'Add Product'}</h2>
      <label>Name <input name="name" value={product.name} onChange={handleChange} required /></label>
      <label>Description <input name="description" value={product.description} onChange={handleChange} required /></label>
      <label>Brand <input name="brand" value={product.brand} onChange={handleChange} required /></label>
      <label>Category <input name="category" value={product.category} onChange={handleChange} required /></label>
      <label>Price <input name="price" type="number" min="0" step="0.01" value={product.price} onChange={handleChange} required /></label>
      <label>Quantity <input name="quantity" type="number" min="0" value={product.quantity} onChange={handleChange} required /></label>
      <label>Release date <input name="releaseDate" type="date" value={product.releaseDate} onChange={handleChange} required /></label>
      <label>Available <input name="available" type="checkbox" checked={product.available} onChange={handleChange} /></label>
      <button type="submit">{product.id ? 'Update' : 'Add'}</button>
      {product.id && <button type="button" onClick={onCancel}>Cancel</button>}
    </form>
  )
}
