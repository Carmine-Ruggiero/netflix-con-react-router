import { Outlet } from 'react-router-dom';
import MyNavbar from './MyNavbar.jsx';
import MyFooter from './MyFooter.jsx';

const Layout = ({ onSearch }) => {
  return (
    <>
      <MyNavbar onSearch={onSearch} />
      
      <main>
        {/* Qui dentro React Router inserirà la Home o i Dettagli del film */}
        <Outlet />
      </main>
      
      <MyFooter />
    </>
  );
};

export default Layout;