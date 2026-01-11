import styles from './Auth.module.css';
import { AuthFormSection } from './module';

export function Auth() {
	console.log('render auth');

	return (
		<div className={styles.auth_page}>
			<AuthFormSection />
		</div>
	);
}
