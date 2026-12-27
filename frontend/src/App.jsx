import { useEffect, useState } from 'react'
import ProductForm from './ProductForm.jsx'
import ProductList from './ProductList.jsx'

const API = 'http://localhost:8080/api/products'

const emptyProduct = {
  name: '',
  description: '',
  brand: '',
  price: '',
  category: '',
  releaseDate: '',
  available: true,
  quantity: '',
}

export default function App() {
  const [products, setProducts] = useState([])
  const [product, setProduct] = useState(emptyProduct)

  async function loadProducts() {
    const response = await fetch(API)
    setProducts(await response.json())
  }

  useEffect(() => {
    loadProducts()
  }, [])

  async function saveProduct(event) {
    event.preventDefault()
    await fetch(product.id ? `${API}/${product.id}` : API, {
      method: product.id ? 'PUT' : 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(product),
    })
    setProduct(emptyProduct)
    loadProducts()
  }

  async function deleteProduct(id) {
    await fetch(`${API}/${id}`, { method: 'DELETE' })
    if (product.id === id) setProduct(emptyProduct)
    loadProducts()
  }

  return (
    <main>
      <h1>My Shop</h1>
      <ProductForm
        product={product}
        setProduct={setProduct}
        onSave={saveProduct}
        onCancel={() => setProduct(emptyProduct)}
      />
      <ProductList products={products} onEdit={setProduct} onDelete={deleteProduct} />
    </main>
  )
}
