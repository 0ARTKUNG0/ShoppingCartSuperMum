import { useDispatch } from 'react-redux'
import Swal from 'sweetalert2'
import { addToCart } from '../redux/carts/actions'
import { removeQuantity } from '../redux/products/Action'

const ProductCard = ({ product }) => {
  const dispatch = useDispatch()

  const handleAddToCart = () => {
    if (!product) return
    const currentStock = product.quantity ?? 0

    if (currentStock <= 0) {
      Swal.fire({
        icon: 'error',
        title: 'สินค้าหมดสต๊อก',
        text: `${product.title || product.name} ไม่มีสต๊อกในขณะนี้`,
        confirmButtonText: 'ตกลง',
        confirmButtonColor: '#ef4444',
      })
      return
    }

    dispatch(addToCart(product))
    dispatch(removeQuantity(product.id))
  }

  const currentStock = product.quantity ?? 0
  const isOutOfStock = currentStock <= 0
  const isLowStock = currentStock > 0 && currentStock < 5

  return (
    <div className="card bg-base-200 shadow-xl relative">
      <div className="badge badge-secondary absolute top-4 right-4 z-10">
        {product.category}
      </div>
      <figure className="px-6 pt-6">
        <img
          src={product.image || product.imageUrl}
          alt={product.name || product.title}
          className={`rounded-xl h-48 w-full object-cover ${
            isOutOfStock ? 'grayscale opacity-60' : ''
          }`}
        />
      </figure>
      {isOutOfStock && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/40 rounded-xl">
          <span className="text-white font-bold text-lg tracking-wider border-2 border-white px-4 py-1 rounded-md rotate-[-12deg]">
            SOLD OUT
          </span>
        </div>
      )}
      <div className="card-body">
        <h2 className="card-title text-lg">{product.name || product.title}</h2>
        <p className="text-sm text-base-content/70">{product.description}</p>
        <div className="flex justify-between items-center mt-2">
          <div className="text-sm">
            <span className="font-semibold">
              {isOutOfStock
                ? 'Out of stock'
                : isLowStock
                  ? `Only ${currentStock} left!`
                  : `In stock: ${currentStock}`}
            </span>
          </div>
          <div className="text-xl font-bold">${product.price}</div>
        </div>
        <div className="card-actions justify-end mt-2">
          <button
            className={`btn btn-sm ${
              isOutOfStock
                ? 'btn-disabled bg-gray-300'
                : 'btn-primary'
            }`}
            onClick={handleAddToCart}
            disabled={isOutOfStock}
          >
            {isOutOfStock ? 'Unavailable' : 'Add to Cart'}
          </button>
        </div>
      </div>
    </div>
  )
}

export default ProductCard
