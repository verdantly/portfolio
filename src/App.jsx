import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Projects from './pages/Projects';
import About from './pages/About';
import CMASAS from './pages/cases/CMASAS';
// import Kiva from './pages/cases/Kiva';
// import SiliconRadio from './pages/cases/SiliconRadio';
// import DreamingZebra from './pages/cases/DreamingZebra';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/about" element={<About />} />
        <Route path="/cases/cmasas" element={<CMASAS />} />
        {/* <Route path="/cases/kiva" element={<Kiva />} /> */}
        {/* <Route path="/cases/silicon-radio" element={<SiliconRadio />} /> */}
        {/* <Route path="/cases/dreaming-zebra" element={<DreamingZebra />} /> */}
      </Routes>
    </Router>
  );
}

export default App;
