module.exports = [
	{
		files: ['src/**/*.js', 'tests/**/*.js'],
		languageOptions: {
			ecmaVersion: 2022,
			sourceType: 'commonjs',
		},
		rules: {
			'no-unused-vars': 'warn',
			'semi': ['error', 'always'],
		},
	},
];
