import { useDispatch, useSelector } from 'react-redux'

const Navbar = () => {
  const dispatch = useDispatch()
  const cartItems = useSelector((state) => state.carts)
  const cartCount = cartItems.reduce(
    (total, item) => total + (item.quantity || 0),
    0
  )

  const handlePageChange = (page) => {
    dispatch({ type: page })
  }

  return (
    <div className="navbar bg-primary text-primary-content shadow-md fixed top-0 left-0 right-0 z-50">
      <div className="flex-1">
        <a className="btn btn-ghost text-xl text-white">ShoppingCart</a>
      </div>
      <div className="flex-none gap-2">
        <a className="btn btn-ghost text-white" onClick={() => handlePageChange('HOME')}>
          Home
        </a>
        <button
          className="btn btn-ghost btn-circle"
          onClick={() => handlePageChange('MY_CARTS')}
        >
          <div className="indicator">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              className="text-white"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
              />
            </svg>
            <span className="badge badge-sm indicator-item bg-error text-white">
              {cartCount}
            </span>
          </div>
        </button>
        <div className="dropdown dropdown-end">
          <div tabIndex="0" role="button" className="btn btn-ghost btn-circle avatar">
            <div className="w-10 rounded-full ring ring-white ring-offset-2 ring-offset-primary">
              <img
                alt="User avatar"
                src="https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp"
              />
            </div>
          </div>
          <ul
            tabIndex="-1"
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-10 mt-3 w-52 p-2 shadow"
          >
            <li>
              <a className="justify-between">
                Profile
                <span className="badge">New</span>
              </a>
            </li>
            <li>
              <a>Settings</a>
            </li>
            <li>
              <a>Logout</a>
            </li>
          </ul>
        </div>
      </div>
    </div>
  )
}

export default Navbar
