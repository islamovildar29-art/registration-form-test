import { Routes, Route } from 'react-router-dom';
import RegisterPage from './pages/RegisterPage';
import UsersPage from './pages/UsersPage';
import Layout from './components/Layout';

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<RegisterPage />} />
        <Route path="/users" element={<UsersPage />} />
      </Routes>
    </Layout>
  );
}