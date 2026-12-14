import { Link } from "react-router";
import styles from "./Home.module.css";

const Home = () => {
	return (
		<div className={styles.hero}>
			<div className={styles.bigHeroText}>
				Query your data, not your server.
			</div>
			<div className={styles.smallHeroText}>
				Open Source - Fast - User Friendly
			</div>
			<div className={styles.text}>
				Upload your CSV files, write SQL queries, and explore your data
				directly in your browser.
			</div>
			<div className={styles.smallHeroText}>
				<span className={styles.emphasize}>Compeletely</span> local
				<br />
				<span className={styles.emphasize}>Easy</span> to use
			</div>
			<div className={styles.buttonContainer}>
				<Link
					to="/app"
					className={styles.button}
					id={styles.startQueryingButton}
				>
					Start Querying
				</Link>
				<a
					href="https://github.com/yunemak/browser-sql"
					className={styles.button}
					id={styles.viewOnGithubButton}
				>
					View on Github
				</a>
			</div>
		</div>
	);
};

export default Home;
