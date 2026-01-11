import styles from './UpdateLicenseSection.module.css';
import FileDocument from '@/assets/svg/file_document.svg?react';
import { UpdateLicense } from '@wail/go/store/LicenseStore';
import { useNavigate } from 'react-router-dom';

export function UpdateLicenseSection() {
	const navigate = useNavigate();
	const description = 'Для начала работы необходимо\nустановить файл лицензии';

	const handlerUpdate = () => {
		UpdateLicense(true);
		navigate('/auth', { replace: true });
	};

	return (
		<section className={styles.update_license_section}>
			<FileDocument className={styles.icon} />
			<h2 className={styles.description}>{description}</h2>
			<label tabIndex={1} className={`${styles.file_input} ${styles.primary}`}>
				Загрузить файл лицензии
				<input type="file" className={styles.file} onChange={handlerUpdate} />
			</label>
		</section>
	);
}
