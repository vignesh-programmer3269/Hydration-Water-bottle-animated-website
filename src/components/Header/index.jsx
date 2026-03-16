import "./index.css";

function Header() {
  const onClickOrderNow = () => {
    window.location.href = "/order";
  };

  return (
    <header className="header">
      <h1>Hydration</h1>
      <button type="button" className="order-now-btn" onClick={onClickOrderNow}>
        Order Now
      </button>
    </header>
  );
}

export default Header;
