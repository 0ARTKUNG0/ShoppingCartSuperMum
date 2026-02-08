import {
  ADD_TO_CART,
  REMOVE_FROM_CART,
  INCREASE_QUANTITY,
  DECREASE_QUANTITY,
} from './actionTypes'
import { initialState } from './initialState'

const nextId = (items) => {
  return items.reduce((id, item) => Math.max(id, item.id), -1) + 1
}

const findProductInCart = (state, action) => {
  return state.find((item) => item.productId === action.payload.id)
}

const cartReducer = (state = initialState, action) => {
  switch (action.type) {
    case ADD_TO_CART: {
      const existingProduct = findProductInCart(state, action)

      if (existingProduct) {
        // If product already in cart, increase quantity
        return state.map((item) => {
          if (item.productId === action.payload.id) {
            return { ...item, quantity: item.quantity + 1 }
          } else {
            return item
          }
        })
      } else {
        // Add new product to cart
        return [
          ...state,
          {
            ...action.payload,
            id: nextId(state),
            productId: action.payload.id,
            quantity: 1,
          },
        ]
      }
    }

    case REMOVE_FROM_CART:
      return state.filter((item) => item.productId !== action.payload)

    case INCREASE_QUANTITY:
      return state.map((product) => {
        if (product.productId === action.payload) {
          return { ...product, quantity: product.quantity + 1 }
        } else {
          return product
        }
      })

    case DECREASE_QUANTITY:
      return state.map((product) => {
        if (product.productId === action.payload) {
          const newQuantity = product.quantity - 1 < 1 ? 1 : product.quantity - 1
          return { ...product, quantity: newQuantity }
        } else {
          return product
        }
      })

    default:
      return state
  }
}

export default cartReducer
