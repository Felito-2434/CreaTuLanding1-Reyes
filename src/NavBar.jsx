import CartWidget from './CartWidget';

function NavBar() {
  return (
    <nav
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '1rem',
        padding: '0.75rem 1rem',
        borderBottom: '1px solid #ddd'
      }}
    >
      <strong style={{ fontSize: '1.25rem' }}>GuauMarket</strong>

      <div style={{ display: 'flex', gap: '1rem' }}>
        <a href="#" style={{ textDecoration: 'none', color: '#333' }}>Inicio</a>
        <a href="#" style={{ textDecoration: 'none', color: '#333' }}>Productos</a>
        <a href="#" style={{ textDecoration: 'none', color: '#333' }}>Contacto</a>
      </div>

      <CartWidget />
    </nav>
  );
}

export default NavBar;
