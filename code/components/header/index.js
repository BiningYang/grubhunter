import Logo from "./logo";
import AuthElement from "./auth-element";

export default function Header() {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        width: "100%",
      }}
    >
      <Logo />
      <AuthElement />
    </div>
  );
}