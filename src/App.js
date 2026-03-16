import {Route, Routes, HashRouter} from 'react-router-dom'
import Home from './pages/home/home'
import About from './pages/about/about'
import NotFoundPage from './pages/notFound/notFound'
import PortofolioModal from './pages/about/portofolio/portofolioModal'

function App() {
  let route = [
    {link: '/', page: Home},
    {link: '/about', page: About},
    {link: '/porto', page: PortofolioModal}
  ]

  return (
    <HashRouter>
      <Routes>
        {
          route.map((val, index) => {
            return <Route key={index} path={val.link} element={<val.page />} />
          })
        }
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </HashRouter>
  );
}

export default App;
