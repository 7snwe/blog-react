import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import PostDetails from './pages/PostDetails';
import AddPost from './pages/AddPost';
import Navbar from '../components/Navbar';


function App() {
  return (
    <BrowserRouter>
      <Navbar/>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/post/:id" element={<PostDetails />} />
        <Route path="/add-post" element={<AddPost />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
