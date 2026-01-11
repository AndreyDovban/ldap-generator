import { useEffect } from 'react';
import { CheckLicense } from '@wail/go/store/LicenseStore';
import { useNavigate, useLocation } from 'react-router-dom';

export function CheckLicenseService() {
	const navigate = useNavigate();
	const location = useLocation();

	useEffect(() => {
		console.log('effect lic');

		CheckLicense().then(lic => {
			if (!lic) {
				if (location.pathname == '/license') {
					console.log('license page: ', lic);
				} else {
					navigate('/license', { replace: true });
				}
			} else {
				if (location.pathname == '/license') {
					console.log('license page: ', lic);
					navigate('/', { replace: true });
				}
			}
		});
	}, [location.pathname, navigate]);

	return null;
}
