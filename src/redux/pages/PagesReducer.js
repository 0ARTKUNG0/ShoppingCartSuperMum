const initialState = {
  home: true,
  myCarts: false
}

const PagesReducer = (state = initialState, action) => {
  console.log('PagesReducer received action:', action.type)
  console.log('Current state:', state)

  switch (action.type) {
    case "HOME":
      console.log('Setting HOME state')
      return {
        home: true,
        myCarts: false
      };
    case "MY_CARTS":
      console.log('Setting MY_CARTS state')
      return {
        home: false,
        myCarts: true
      };
    default:
      return state;
  }
}

// Action creators
export const setPage = (page) => {
  if (page === 'home') {
    return { type: 'HOME' }
  } else if (page === 'myCarts') {
    return { type: 'MY_CARTS' }
  }
}

export default PagesReducer