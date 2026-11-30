import styles from "./Logo.module.css";

/** Decorative stacked mark. The page heading is set by the caller. */
export function LogoTitle() {
  return (
    <div className={styles.title}>
      <img className={styles.lockup} src="/brand/stylish-logo.svg" alt="" width={350} height={332} />
    </div>
  );
}
