import pkg from './package.json' with {type:'json'}

export default {
	// import name from package.json
	name: pkg.name,
	triggers: {
		keywords: ['compare', 'vs', 'versus', 'better', 'difference between', 'or']
	},
	query_format: {
		regex: [
			'HD_COMPANY.NAME (vs|versus) HD_COMPANY.NAME',
			'compare HD_COMPANY.NAME (vs|and) HD_COMPANY.NAME'
		]
	},
	client: {
		location: pkg.module,
		moduleName: pkg.umdName || 'HD' + pkg.name,
		baseURL: '/' + pkg.name,
	},
	format: {
		mainline: true,
		sidebar: true
	},
	permissions: {},
	info: {}
}
