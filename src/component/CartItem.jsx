import React from 'react'
import { useSelector, useDispatch } from 'react-redux'
import Swal from 'sweetalert2'
import {
  increaseQuantity,
  decreaseQuantity,
  removeFromCart,
} from '../redux/carts/actions'
import { addQuantity, removeQuantity } from '../redux/products/Action'

const CartItem = () => {
  const cartItems = useSelector((state) => state.carts)
  const products = useSelector((state) => state.products)
  const dispatch = useDispatch()

  const handleDecreaseQuantity = (productId) => {
    const cartItem = cartItems.find((item) => item.productId === productId)
    if (!cartItem) return

    if (cartItem.quantity <= 1) {
      // If last item, remove from cart
      dispatch(removeFromCart(productId))
      dispatch(addQuantity(productId, 1))
    } else {
      // Otherwise decrease by 1
      dispatch(decreaseQuantity(productId))
      dispatch(addQuantity(productId, 1))
    }
  }

  const handleIncreaseQuantity = (productId) => {
    const cartItem = cartItems.find((item) => item.productId === productId)
    const product = products.find((p) => p.id === productId)
    if (!cartItem || !product) return

    // Check stock availability
    const availableStock = product.quantity ?? 0
    if (cartItem.quantity < availableStock) {
      dispatch(increaseQuantity(productId))
      dispatch(removeQuantity(productId))
    } else {
      Swal.fire({
        icon: 'warning',
        title: 'สินค้าหมดสต๊อก',
        text: `ไม่สามารถเพิ่มสินค้านี้ได้ เพราะสต๊อกไม่เพียงพอ`,
        confirmButtonText: 'ตกลง',
        confirmButtonColor: '#4f46e5',
      })
    }
  }

  // Calculate totals
  const subtotal = cartItems.reduce(
    (sum, p) => sum + (p.price || 0) * (p.quantity || 0),
    0
  )
  const shipping = cartItems.length > 0 ? 4.99 : 0
  const total = subtotal + shipping

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
      <div className="lg:col-span-2">
        <h2 className="text-2xl font-semibold mb-4">Shopping Cart</h2>

        {cartItems.length === 0 ? (
          <div className="p-8 bg-base-100 rounded shadow-sm">
            Your cart is empty
          </div>
        ) : (
          <div className="space-y-4">
            {cartItems.map((item) => {
              const itemTotal = (item.price || 0) * (item.quantity || 0)

              return (
                <div
                  key={item.id}
                  className="flex items-center justify-between bg-base-100 rounded-lg p-4 shadow-sm"
                >
                  {/* Product info */}
                  <div className="flex items-center gap-4">
                    <img
                      src={item.imageUrl || item.image}
                      alt={item.title || item.name}
                      className="w-24 h-24 object-cover rounded-md"
                    />
                    <div>
                      <h3 className="font-bold text-lg">
                        {item.title || item.name}
                      </h3>
                      <p className="text-base-content/70">Price: ${item.price}</p>
                      <p className="text-sm bg-base-200 inline-block px-2 py-0.5 rounded mt-1">
                        {item.category}
                      </p>
                    </div>
                  </div>

                  {/* Quantity controls and total */}
                  <div className="flex flex-col items-end gap-2">
                    <div className="flex items-center border border-base-300 rounded-lg overflow-hidden">
                      <button
                        onClick={() => handleDecreaseQuantity(item.productId)}
                        className="px-3 py-1 hover:bg-base-200 transition-colors"
                      >
                        -
                      </button>
                      <div className="px-3 py-1 font-medium border-x border-base-300 min-w-[3rem] text-center">
                        {item.quantity}
                      </div>
                      <button
                        onClick={() => handleIncreaseQuantity(item.productId)}
                        className="px-3 py-1 hover:bg-base-200 transition-colors"
                      >
                        +
                      </button>
                    </div>

                    <div className="text-right">
                      <span className="text-sm text-base-content/50 mr-2">
                        Total:
                      </span>
                      <span className="text-lg font-bold text-primary">
                        ${itemTotal.toFixed(2)}
                      </span>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>

      <aside className="lg:col-span-1">
        <div className="bg-base-100 rounded-lg p-6 shadow-sm sticky top-24">
          <h3 className="font-bold mb-4 text-lg">Order Summary</h3>
          <div className="flex justify-between text-base-content/70 mb-2">
            <span>Subtotal</span>
            <span>${subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-base-content/70 mb-4">
            <span>Shipping</span>
            <span>${shipping.toFixed(2)}</span>
          </div>
          <hr className="my-4 border-base-300" />
          <div className="flex justify-between font-bold text-xl mb-6">
            <span>Total</span>
            <span>${total.toFixed(2)}</span>
          </div>
          <button className="btn btn-primary w-full">Checkout</button>
        </div>
      </aside>
    </div>
  )
}

export default CartItem
