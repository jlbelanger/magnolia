import ci from '@jlbelanger/ci/eslint';
import { defineConfig } from 'eslint/config';

export default defineConfig([
	{
		ignores: ['build/**/*', 'public/assets/js/*.min.js', 'vendor/**/*'],
	},
	...ci,
]);
