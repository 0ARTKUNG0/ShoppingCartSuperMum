import React from 'react'
import './App.css'
import { Provider } from 'react-redux'
import Navbar from './component/layout/navbar'
import Footer from './component/layout/Footer'
import Pages from './pages/Page'
import store from './redux/store'

function App() {
  return (
    <div className="App pt-16">
      <Provider store={store}>
        <Navbar />
        <Pages />
        <Footer />
      </Provider>
    </div>
  )
}

export default App