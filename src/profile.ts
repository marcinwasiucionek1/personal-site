import { existsSync } from 'node:fs';

export const profile = {
	jobTitle: 'Lead DevSecOps Engineer',
	employer: 'Statkraft',
	photo: import.meta.env.PROFILE_PHOTO_URL?.trim() ||
		(existsSync('public/profile-photo.jpg') ? '/profile-photo.jpg' : undefined),
	linkedin: 'https://www.linkedin.com/in/marcin-wasiucionek/',
	github: 'https://github.com/marcinwasiucionek1',
	knowsAbout: [
		'Platform Engineering', 'DevSecOps', 'Engineering Leadership',
		'Kubernetes', 'CI/CD', 'Software Security',
	],
};
