import { ADD_PRODUCT, ADD_QUANTITY, REMOVE_QUANTITY } from './ActionType'
import { initialState } from './initialState'

const nextID = (items) => {
  return items.reduce((maxId, item) => Math.max(item.id, maxId), -1) + 1
}

const ProductReducer = (state = initialState, action) => {
  switch (action.type) {
    case ADD_PRODUCT: {
      return [
        ...state,
        {
          id: nextID(state),
          name: action.payload.title || action.payload.productName,
          title: action.payload.title || action.payload.productName,
          category: action.payload.category,
          image: action.payload.imageUrl,
          imageUrl: action.payload.imageUrl,
          price: parseFloat(action.payload.price),
          quantity: parseInt(action.payload.quantity),
          description: action.payload.description || 'No description available',
        },
      ]
    }

    case ADD_QUANTITY: {
      return state.map((product) => {
        if (product.id === action.payload.productId) {
          const current = product.quantity ?? 0
          return {
            ...product,
            quantity: current + action.payload.quantity,
          }
        } else {
          return product
        }
      })
    }

    case REMOVE_QUANTITY: {
      return state.map((product) => {
        if (product.id === action.payload.productId) {
          const current = product.quantity ?? 0
          return { ...product, quantity: Math.max(0, current - 1) }
        } else {
          return product
        }
      })
    }

    default:
      return state
  }
}

export default ProductReducer
