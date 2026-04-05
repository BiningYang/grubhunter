import Logo from "./logo";

const Header = () => {
  return (
    <header
      style={{
        position: "sticky",
        top: 0,
        background: "white",
        padding: "1rem",
        borderBottom: "1px solid #eee",
        zIndex: 1,
      }}
    >
      <Logo />
    </header>
  );
};

export default Header;