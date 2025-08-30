import nodeResolve from "@rollup/plugin-node-resolve";
import commonjs from "@rollup/plugin-commonjs";
import terser from "@rollup/plugin-terser";
import path from "node:path";
import url from "node:url";
import json from '@rollup/plugin-json';
import { glob } from 'glob'
import fs from 'node:fs';
const isWatching = !!process.env.ROLLUP_WATCH;
const flexPlugin = "com.lab.toolkit.plugin";

/**
 * @type {import('rollup').RollupOptions}
 */
const config = {
	input: "src/plugin.js",
	output: {
		file: `${flexPlugin}/backend/plugin.cjs`,
		format: "cjs",
		sourcemap: isWatching,
		sourcemapPathTransform: (relativeSourcePath, sourcemapPath) => {
			return url.pathToFileURL(path.resolve(path.dirname(sourcemapPath), relativeSourcePath)).href;
		},
	},
	plugins: [
		json(),
		commonjs(),
		{
			name: "watch-externals",
			buildStart: function () {
				this.addWatchFile(`${flexPlugin}/manifest.json`);
				const vueFiles = glob.sync(`${flexPlugin}/ui/*.vue`);
                vueFiles.forEach((file) => {
                    this.addWatchFile(file);
                });
			},
		},
		nodeResolve({
			browser: false,
			exportConditions: ["node"],
			preferBuiltins: true
		}),
		!isWatching && terser(),
		// {
		// 	name: "emit-module-package-file",
		// 	generateBundle() {
		// 		this.emitFile({ fileName: "package.json", source: `{ "type": "module" }`, type: "asset" });
		// 	}
		// },
		{
			name: "copy-package-json",
			writeBundle: async () => {
				try {
					// Create package.json file with dependencies
					const packageJson = {
						"name": "plugin-backend",
						"version": "1.0.0",
						"private": true,
						"dependencies": {
							"@napi-rs/canvas": "*",
							"native-sound-mixer": "*",
							"vuedraggable": "*"
						}
					};
					
					// Ensure target directory exists
					const packageJsonPath = path.join(flexPlugin, 'backend', 'package.json');
					fs.writeFileSync(packageJsonPath, JSON.stringify(packageJson, null, 2));
					
					console.log('Successfully generated package.json, please run npm install in the plugin directory');
				} catch (err) {
					console.error('Error generating package.json:', err);
				}
			}
		},
		// {
		// 	name: "copy-native-modules",
		// 	writeBundle: async () => {
		// 		try {
		// 			// Ensure target directory exists
		// 			const addonsDir = path.join(flexPlugin, 'backend', 'addons');
		// 			if (!fs.existsSync(addonsDir)) {
		// 				fs.mkdirSync(addonsDir, { recursive: true });
		// 			}
					
		// 			// Copy native-sound-mixer .node file
		// 			const nodeModulesPath = path.join(process.cwd(), 'node_modules', 'native-sound-mixer');
		// 			const nativeFiles = glob.sync(path.join(nodeModulesPath, '**/*.node'));
					
		// 			for (const file of nativeFiles) {
		// 				const fileName = path.basename(file);
		// 				const destPath = path.join(addonsDir, fileName);
		// 				fs.copyFileSync(file, destPath);
		// 				console.log(`Copied native module: ${fileName}`);
		// 			}
		// 		} catch (err) {
		// 			console.error('Error copying native modules:', err);
		// 		}
		// 	}
		// }
	],
	external: [
		// Exclude all native modules and node built-in modules
		'@napi-rs/canvas',
		'fs', 'path', 'os', 'util',
		'native-sound-mixer', 
		/^node:/,
		/\.node$/
	]
};

export default config;
