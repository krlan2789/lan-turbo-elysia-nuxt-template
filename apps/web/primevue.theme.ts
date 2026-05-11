import { definePreset } from "@primeuix/themes";
import type { LaraBaseDesignTokens } from "@primeuix/themes/lara/base";
import BaseTheme from "@primeuix/themes/lara";
import type { Preset } from "@primeuix/themes/types";
import {
	englishViolet,
	darkSilver,
	// charcoal,
	emerald,
	green,
	lime,
	red,
	orange,
	amber,
	yellow,
	teal,
	cyan,
	sky,
	blue,
	indigo,
	violet,
	purple,
	fuchsia,
	pink,
	rose,
} from "./app/utils/color-scale";

const primary = englishViolet;

const customPreset: Preset<LaraBaseDesignTokens> = {
	css: "rounded-none hover:rounded-none",
	primitive: {
		emerald: emerald,
		green: green,
		lime: lime,
		red: red,
		orange: orange,
		amber: amber,
		yellow: yellow,
		teal: teal,
		cyan: cyan,
		sky: sky,
		blue: blue,
		indigo: indigo,
		violet: violet,
		purple: purple,
		fuchsia: fuchsia,
		pink: pink,
		rose: rose,
		neutral: darkSilver,
	},
	semantic: {
		primary: primary,
	},
};

const Noir = definePreset(BaseTheme, customPreset);

export default Noir;
