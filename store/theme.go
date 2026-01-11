package store

type ThemeStore struct {
	Theme string
}

func NewThemeStore() *ThemeStore {
	return &ThemeStore{
		Theme: "dark",
	}
}

func (th *ThemeStore) GetTheme() string {
	return th.Theme
}

func (th *ThemeStore) ChangeTheme(theme string) {
	th.Theme = theme
}

func (th *ThemeStore) ToggleTheme() {
	if th.Theme == "dark" {
		th.Theme = "light"
	} else {
		th.Theme = "dark"
	}
}
