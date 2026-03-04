import style from "./menu.module.css";

export default function Menu({ children, className }) {
  return (
    <nav className={`${style.Menu} ${className}`}>
      <ul>{children}</ul>
    </nav>
  );
}
