export const hooks = {
	readPackage(pkg) {
		if (pkg.name === 'typedoc' && pkg.version === '0.28.20') {
			delete pkg.peerDependencies.typescript;
			pkg.dependencies.typescript = '6.0.3';
		}

		return pkg;
	},
};
