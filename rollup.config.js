import resolve from "@rollup/plugin-node-resolve";
import commonjs from "@rollup/plugin-commonjs";
import babel from "@rollup/plugin-babel";
import peerDepsExternal from "rollup-plugin-peer-deps-external";
import postcss from "rollup-plugin-postcss";
import terser from "@rollup/plugin-terser";
import obfuscator from "rollup-plugin-javascript-obfuscator";

export default {
  input: "src/index.js",

  output: [
    {
      file: "dist/index.js",
      format: "cjs",
      sourcemap: false,
    },
    {
      file: "dist/index.esm.js",
      format: "esm",
      sourcemap: false,
    },
  ],

  plugins: [
    peerDepsExternal(),

    resolve({
      extensions: [".js", ".jsx"],
    }),

    commonjs(),

    postcss({
      extract: false,
      minimize: true,
    }),

    babel({
      babelHelpers: "bundled",
      extensions: [".js", ".jsx"],
      exclude: "node_modules/**",
    }),

    terser(),

    obfuscator({
      compact: true,

      controlFlowFlattening: true,
      controlFlowFlatteningThreshold: 1,

      stringArray: true,
      stringArrayEncoding: ["base64"],
      stringArrayThreshold: 1,

      identifierNamesGenerator: "hexadecimal",

      selfDefending: true,

      renameGlobals: false,
    }),
  ],
};