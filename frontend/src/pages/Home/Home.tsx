import styles from './Home.module.css';
export function Home() {
	console.log('render home');

	return (
		<div className={styles.home_page}>
			<h2>Home</h2>
		</div>
	);
}
