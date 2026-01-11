import { create } from 'zustand';
import { ChangeTheme } from '@wail/go/store/ThemeStore';

interface IThemeStore {
	theme: 'dark' | 'light';
	setTheme: (th: 'dark' | 'light') => void;
	toggleTheme: () => void;
}

const initial = 'dark';

export const useThemeStore = create<IThemeStore>(set => ({
	theme: initial,
	setTheme: (newTheme: 'dark' | 'light') =>
		set(() => {
			document.body.setAttribute('data-theme', newTheme);
			return { theme: newTheme };
		}),
	toggleTheme: () =>
		set((state: IThemeStore) => {
			const t = state.theme == 'dark' ? 'light' : 'dark';
			ChangeTheme(t);
			if (t == 'dark') {
				document.body.setAttribute('data-theme', 'dark');
			} else {
				document.body.setAttribute('data-theme', 'light');
			}
			return { theme: t };
		}),
}));
