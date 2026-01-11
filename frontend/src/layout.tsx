import { Header, Main } from '@/components';
import { CheckLicenseService, ToggleThemeService } from './services';
import { Outlet } from 'react-router-dom';

const Layout = () => {
	console.log('render layout');

	return (
		<>
			<ToggleThemeService />
			<CheckLicenseService />
			<Header />
			<Main>
				<Outlet />
			</Main>
		</>
	);
};

export default Layout;
