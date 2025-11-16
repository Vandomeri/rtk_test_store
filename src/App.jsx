import { useDispatch, useSelector } from 'react-redux'
import { addToCart } from './stores/cartSlice'
import { useEffect } from 'react'
import { fetchProducts } from './stores/productsSlice'

function App() {


  const dispatch = useDispatch()

  const cart = useSelector(state => state.cart)
  const products = useSelector(state => state.products.items)
  useEffect(() => {
    dispatch(fetchProducts())
  }, [])

  return (
    <div>
      <div>

      </div>
      {products.map((product) => (
        <div style={{ border: '1px solid black' }}>
          <h3>{product.title}</h3>
          <button
            onClick={() => dispatch(addToCart(product))}
          >Купить!</button>
        </div>
      ))}

      <hr />

      <h1>Cart (в Redux)</h1>
      {cart.length === 0 && <p>Empty</p>}

      {cart.map(item => (
        <div key={item.id}>
          {item.title} — {item.quantity} шт.
        </div>
      ))}
    </div>

  )
}

export default App
