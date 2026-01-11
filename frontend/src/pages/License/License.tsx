import styles from './License.module.css';
import { UpdateLicenseSection } from './modules';

export function License() {
	console.log('render license');

	return (
		<div className={styles.license_page}>
			<UpdateLicenseSection />
		</div>
	);
}
