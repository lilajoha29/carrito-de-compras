import './App.css'
import { Products } from './components/products'
import { Shopping } from './components/shopping'
import { Header } from './components/header'
import products from './mocks/products.json'
import { useCart } from './useCart'

function App() {
  const { cart, addToCart, decreaseQuantity, removeFromCart, subtotal, tax, shipping, total } = useCart()

  return (
    <>
      <Header />
      <Shopping cart={cart} increaseQuantity={addToCart} decreaseQuantity={decreaseQuantity} removeFromCart={removeFromCart} subtotal={subtotal} tax={tax} shipping={shipping} total={total} />
      <Products products={products} addToCart={addToCart}></Products>
    </>
  )
}

export default App
