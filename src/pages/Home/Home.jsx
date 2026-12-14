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
		</div>
	);
};

export default Home;
