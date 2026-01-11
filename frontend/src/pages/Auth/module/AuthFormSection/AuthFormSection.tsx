import styles from './AuthFormSection.module.css';
import { Button, Input, CheckBox, Select } from '@/ui';
const catalogs = ['ALDPro', 'FreeIpa', 'Samba', 'Avanpost'];

export function AuthFormSection() {
	return (
		<form className={styles.auth_form_section}>
			<h3 className={styles.title}>Данные для подключения </h3>

			<label className={styles.label}>
				<span>Сервер</span>
				<Input className={styles.field} name="server" type="text" />
			</label>
			<label className={styles.label}>
				<span>Порт</span>
				<Input className={styles.field} name="port" type="text" />
			</label>
			<label className={styles.label}>
				<span>Использовать SSL</span>
				<CheckBox />
			</label>

			<label className={styles.label}>
				<span>Домен</span>
				<Input className={styles.field} name="domain" type="text" />
			</label>
			<label className={styles.label}>
				<span>Тип каталога</span>
				<Select className={styles.field} name="catalog" id="catalog" options={catalogs} value="Samba" />
			</label>

			<label className={styles.label}>
				<span>Логин</span>
				<Input className={styles.field} name="login" type="text" />
			</label>
			<label className={styles.label}>
				<span>Пароль</span>
				<Input className={styles.field} name="password" type="password" />
			</label>

			<Button appearance="primary">Подключить</Button>
			<Button appearance="quaternary">Отмена</Button>
		</form>
	);
}
