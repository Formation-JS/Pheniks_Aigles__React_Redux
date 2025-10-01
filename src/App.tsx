import { Route, Routes } from 'react-router';
import './App.css'
import HomePage from './pages/home.page';
import AboutPage from './pages/about.page';
import MessagePage from './pages/message.page';
import Header from './components/layouts/header/header';

function App() {

  return (
    <>
      <Header />
      <main>
        <Routes>
          <Route index element={<HomePage />} />
          <Route path='about' element={<AboutPage />} />
          <Route path='message' element={<MessagePage />} />
        </Routes>
      </main>
    </>
  )
}

export default App
