import logo from './logo.svg';
import Navbar from './Compnent/Navbar';
import { Routes, Route } from 'react-router-dom';
import Home from './Compnent/Home';
import Aboutme from './Compnent/Aboutme';
import Offer from './Compnent/Offer';
import Contact from './Compnent/Contact';
function App() {
  return (
 
   <>
   <Navbar/>
   <Routes>
    <Route path='/Home' element={<Home/>}/>
    <Route path='/Aboutme' element={<Aboutme/>}/>
    <Route path='/Offer' element={<Offer/>}/>
    <Route path='/Contact' element={<Contact/>}/>
   </Routes>
   </>
  );
}

export default App;
