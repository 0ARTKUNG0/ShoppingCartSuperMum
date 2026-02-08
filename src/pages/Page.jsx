import { Routes, Route } from 'react-router-dom'
import { useSelector } from 'react-redux'
import Home from './Home'
import MyCarts from './MyCarts'

const Pages = () => {
  const page = useSelector((state) => state.pages)

  return (
    <Routes>
      <Route path="/" element={page.home ? <Home /> : <MyCarts />} />
    </Routes>
  )
}

export default Pages
