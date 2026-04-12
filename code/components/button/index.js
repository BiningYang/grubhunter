import React from "react";
import styles from "./index.module.css";

export default function Button({
  disabled = false,
  children,
  variant = "default",
  clickHandler,
}) {
  function renderContent(children) {
    return <span>{children}</span>;
  }

  const className = [
    styles.button,
    styles[variant],
    disabled ? styles.disabled : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div
      className={className}
      onClick={disabled ? undefined : clickHandler}
    >
      {renderContent(children)}
    </div>
  );
}