import Link from "next/link";
import Image from "next/image";
import styles from "./index.module.css";

const Logo = () => {
  return (
    <Link href="/">
      <div className={styles.root}>
        <Image
          src="/assets/logo.svg"
          alt="GrubHunter Logo"
          fill
        />
      </div>
    </Link>
  );
};

export default Logo;