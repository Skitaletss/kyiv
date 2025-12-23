import { Routes, Route } from 'react-router-dom';
import Lavra from './Lavra';
import Maidan from './Maidan';
import Khreschatyk from './Khreschatyk';

export default function Attractions() {
  return (
    <div>
      <h2>Інші пам'ятки Києва</h2>
      <Routes>
        <Route path="lavra" element={<Lavra />} />
        <Route path="maidan" element={<Maidan />} />
        <Route path="khreschatyk" element={<Khreschatyk />} />
      </Routes>
    </div>
  );
}
