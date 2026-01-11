package store

import "fmt"

type LicenseStore struct {
	Valid bool
}

func NewLicenseStore() *LicenseStore {
	return &LicenseStore{
		Valid: false,
	}
}

func (l *LicenseStore) CheckLicense() bool {
	fmt.Println("check license")
	return l.Valid
}

func (l *LicenseStore) UpdateLicense(lic bool) {
	l.Valid = lic
}
