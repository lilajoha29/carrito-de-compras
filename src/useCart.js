import { useState, useMemo } from 'react'
import productsData from '../src/mocks/products.json'

export function useCart () {
    const [cart, setCart] = useState([])

    const addToCart = product => {
        setCart(prevCart => {
            
            const productInCartIndex = prevCart.findIndex(item => item.id === product.id);

            if (productInCartIndex >= 0) {
                const newCart = structuredClone(prevCart);
                const productInCart = newCart[productInCartIndex];

                if (productInCart.quantity < product.stock) {
                    productInCart.quantity += 1;
                }
                return newCart;
            }

            return product.stock > 0 ? [...prevCart, { ...product, quantity: 1 }] : prevCart;
        })
    }

    const decreaseQuantity = product => {
        setCart(prevCart => {
            const productInCart = prevCart.find(item => item.id === product.id)

            if (productInCart?.quantity === 1) {
                return prevCart.filter(item => item.id !== product.id)
            }

            return prevCart.map(item =>
                item.id === product.id
                ? { ...item, quantity: item.quantity - 1 }
                : item
            )
        })
    }

    const removeFromCart = product => {
        setCart(prevCart => prevCart.filter(item => item.id !== product.id))
    }

    const { subtotal, tax, shipping, total } = useMemo(() => {
        const subtotal = cart.reduce((acc, product) => {
            return acc + (product.price * product.quantity)
        }, 0)

        const taxRate = productsData.taxRate;
        const tax = subtotal * taxRate;
        const shipping = productsData.shipping
        const total = subtotal + tax + shipping

        return { subtotal, tax, shipping, total }
    }, [cart])

    return { cart, addToCart, decreaseQuantity, removeFromCart, subtotal, tax, shipping, total }
}