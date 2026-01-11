import { useLayoutEffect } from 'react';
import { useThemeStore } from '@/store';
import { GetTheme } from '@wail/go/store/ThemeStore';

export function ToggleThemeService() {
	const { setTheme } = useThemeStore();

	useLayoutEffect(() => {
		console.log('effect theme');

		GetTheme().then(theme => {
			if (theme == 'dark') {
				setTheme('dark');
			} else {
				setTheme('light');
			}
		});
	}, [setTheme]);

	return null;
}
