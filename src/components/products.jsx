import { ShoppingBagIcon  } from '@heroicons/react/24/solid';

export function Products ({ products, addToCart }) {
    return (
        <main className='products'>
        <ul className='sm:grid sm:grid-cols-3 gap-4 flex flex-col items-center justify-center p-4'>
            {products.products.map(product => {
                return (
                    <li className={`border rounded-lg w-44 flex flex-col items-center justify-center ${product.stock === 0 ? 'border-red-500' : 'border-blue-400'}`} key={product.id}>
                        <img
                            className='h-44 w-44  rounded-lg object-contain '
                            src={product.image}
                            alt={product.title}
                        />
                        <div className='flex flex-col p-2 items-center justify-center'>
                            <strong className='truncate'>
                                {product.title}
                            </strong>
                            <span>
                                ${product.price}
                            </span>
                            <button
                                onClick={() => addToCart(product)}
                                disabled={product.stock === 0}
                                className='flex flex-row items-center justify-center gap-2 bg-blue-500 text-white rounded-md mt-2 p-2 hover:bg-blue-600 disabled:bg-gray-500 disabled:cursor-not-allowed'
                            >
                                Agregar<ShoppingBagIcon className="w-4 h-4" />
                            </button>
                        </div>
                        <p>stock: <span>{product.stock}</span></p>
                    </li>
                )
            })}
        </ul>
    </main>
    )
}