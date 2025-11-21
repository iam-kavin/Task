import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { UsersList } from './pages/UsersList';
import { UserDetail } from './pages/UserDetail';
import './App.css';

const App = () => (
  <BrowserRouter>
    <div className="app-shell">
      
      <main className="app-main">
        <Routes>
          <Route path="/" element={<UsersList />} />
          <Route path="/user/:id" element={<UserDetail />} />
        </Routes>
      </main>
    </div>
  </BrowserRouter>
);

export default App;
