import React from 'react'
import Header from './Components/Header/Header'
import Footer from './Components/Footer/Footer'
import BlogPage from './Components/Blog-detalies/Blog-page/BlogPage'
import Articles from './Components/Blog-detalies/Articles/Articles'
import Contact from './Components/Blog-detalies/Contact/Contact'
import BookTable from './Components/Blog-detalies/BookTable/BookTable'

const App = () => {
  return (
    <div>
      <Header/>
      <Footer/>
      <BlogPage/>
      <Articles/>
      <Contact/>
      <BookTable/>
    </div>
  )
}

export default App