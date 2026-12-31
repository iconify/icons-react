import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.z3-pzwblw {
  fill: currentColor;
  d: path("M10 2h4a2 2 0 0 1 2 2h1a3 3 0 0 1 3 3v4.122a1 1 0 0 1-1.25.968a3.01 3.01 0 0 0-3.678 2.233a1 1 0 0 1-.749.749a2.95 2.95 0 0 0-1.425.781a2.997 2.997 0 0 0 .114 4.4A1.002 1.002 0 0 1 12.347 22H7a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3h1a2 2 0 0 1 2-2m4 2h-4v2h4Zm5 11v2h2a1 1 0 0 1 0 2h-2v2a1 1 0 0 1-2 0v-2h-2a1 1 0 0 1 0-2h2v-2a1 1 0 0 1 2 0");
}
</style><path class="z3-pzwblw"/>`,
		"fallback": "coolicons:clipboard-plus-corner-fill",
	});
}

export default Component;
