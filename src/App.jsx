import { Routes, Route } from "react-router";
import Navbar from './components/navbar.jsx'
import IntroPage from './components/introPage.jsx'
import MenCollectionPage from './pages/men.jsx'
import WomenCollectionPage from './pages/women.jsx'
import TrendingCollectionPage from './pages/trendingCollection.jsx'
import Footer from './components/footer.jsx'
import CartPage from './pages/cart.jsx'
import { CartProvider } from './context/CartContext.jsx'
import { WishlistProvider } from './context/WishlistContext.jsx'
import { ToastProvider } from './components/Toast.jsx'
import NotFound from './pages/notFound.jsx'

const App = () => {
  return (
    <CartProvider>
      <WishlistProvider>
        <ToastProvider>
          <Navbar />
          <Routes>
            <Route path="/cart" element={<CartPage />} />
            <Route path="/" element={<IntroPage />} />
            <Route path="/men" element={<MenCollectionPage />} />
            <Route path="/women" element={<WomenCollectionPage />} />
            <Route path="/trendingCollection" element={<TrendingCollectionPage />} />
            <Route path="/notFound" element={<NotFound />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
          <Footer />
        </ToastProvider>
      </WishlistProvider>
    </CartProvider>
  )
}

export default App
