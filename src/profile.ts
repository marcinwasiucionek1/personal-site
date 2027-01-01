import { sitePath } from './sitePath';
import { existsSync } from 'node:fs';

export const profile = {
	jobTitle: 'Lead DevSecOps Engineer',
	employer: 'Statkraft',
	photo: import.meta.env.PROFILE_PHOTO_URL?.trim() ||
		(existsSync('public/profile-photo.jpg') ? sitePath('/profile-photo.jpg') : undefined),
	linkedin: 'https://www.linkedin.com/in/marcin-wasiucionek/',
	github: 'https://github.com/marcinwasiucionek1',
	knowsAbout: [
		'Platform Engineering', 'DevSecOps', 'Engineering Leadership',
		'Kubernetes', 'CI/CD', 'Software Security',
	],
};
