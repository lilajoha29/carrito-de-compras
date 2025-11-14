import { useState } from 'react'
import { ShoppingCartIcon, TrashIcon, XMarkIcon   } from '@heroicons/react/24/solid';

export function Shopping ({ cart, increaseQuantity, decreaseQuantity, removeFromCart, subtotal, tax, shipping, total}) {
    const [isOpen, setIsOpen] = useState(false)

    const handleToggleCart = () => {
        setIsOpen(!isOpen)
    }

    return (
        <>
            {!isOpen && ( 
                <label className={`bg-blue-500 text-white rounded-full fixed bottom-8 right-8 p-3 cursor-pointer z-50 hover:bg-blue-600 transition-opacity ${cart.length === 0 ? ' opacity-60 pointer-events-none' : 'opacity-100'}`} onClick={handleToggleCart} >
                    <ShoppingCartIcon className='w-6 h-6' />
                </label>
            )}

            <aside className={`cart ${isOpen ? 'is-open' : ''} bg-gray-800 text-white fixed top-0 right-0 h-full sm:w-52 w-full p-4 transition-transform transform ${isOpen ? 'translate-x-0' : 'translate-x-full'} flex flex-col`}>
                <div className='flex items-center justify-between mb-4'>
                    <h1 className='text-xl font-bold text-white'>Shopping Cart</h1>
                    <button onClick={handleToggleCart} className="text-gray-300 hover:text-white">
                        <XMarkIcon className="w-6 h-6" />
                    </button>
                </div>
                <ul className='flex flex-col gap-4 overflow-y-auto scroll-hide sm:w-44 items-center justify-center'>
                    {cart.map(product => (
                        <li 
                            className={`border rounded-lg w-44 flex flex-col items-center justify-center mt-4 ${product.stock === 0 ? 'border-red-500' : 'border-blue-400'}`} 
                            key={product.id}>
                            <img
                                className='h-44 w-44 rounded-lg object-contain '
                                src={product.image}
                                alt={product.title}
                            />
                            <div className='flex flex-col p-2 items-center justify-center'>
                                <div className='flex justify-between items-center w-full'>
                                    <strong className='truncate text-sm'>
                                            {product.title}
                                    </strong>
                                    <button onClick={() => removeFromCart(product)} className='text-blue-500 hover:text-blue-700'>
                                        <TrashIcon className='w-4 h-4' />
                                    </button>
                                </div>
                                <div className="flex flex-row gap-2 items-center justify-between w-full mt-2">
                                    <span>
                                    ${product.price.toLocaleString('es-CO')}
                                    </span>
                                    <div 
                                    className='flex gap-2 items-center'>
                                        <button 
                                            onClick={() => decreaseQuantity(product)} 
                                            className='bg-gray-600 rounded px-2'>
                                            -
                                        </button>
                                        <small>
                                        {product.quantity} 
                                        </small>
                                        <button 
                                            onClick={() => increaseQuantity(product)} 
                                            className={`${product.stock === 0 ? 'bg-red-600' : 'bg-gray-600'} rounded px-2 disabled:opacity-50 disabled:cursor-not-allowed`}
                                            disabled={product.quantity >= product.stock}
                                        >+</button>
                                    </div>
                                </div>
                            </div>
                            <p>stock: <span>{product.stock}</span></p>
                        </li>)
                    )}
                </ul>

                {cart.length > 0 && (
                    <div className='mt-4 pt-4 border-t border-gray-600 text-left text-sm space-y-1'>
                        <p>Subtotal: <span>${subtotal.toLocaleString('es-CO')}</span></p>
                        <p>Envío: <span>${shipping.toLocaleString('es-CO')}</span></p>
                        <p>Impuestos (19%): <span>${tax.toLocaleString('es-CO')}</span></p>
                        <hr className='border-gray-600 my-2'/>
                        <h6 className=' font-bold w-44'>Total a pagar: <span className='float-right'>${total.toLocaleString('es-CO')}</span></h6>
                    </div>
                )}
            </aside>
        </>
    )
}