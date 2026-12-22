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
		"content": `<style>.cuyn6tgcc {
  fill: currentColor;
}

.k6e4gsv2b {
  d: path("m4.335 8.476l5.672-5.042a3 3 0 0 1 3.986 0l5.67 5.04l.002.002l1.999 1.777a.997.997 0 0 1-.349 1.696a1 1 0 0 1-.979-.202L20 11.449V19a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3v-7.551l-.336.298a.999.999 0 1 1-1.328-1.494ZM6 9.671V19a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1V9.671l-5.336-4.742a1 1 0 0 0-1.328-.001Z");
}

.uq5r2pjip {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("m13.993 3.434l7.671 6.819a1 1 0 0 1 .334.688a1 1 0 0 1-.251.723l-.013.015a1 1 0 0 1-1.412.083L20 11.476V19a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3v-7.524l-.322.286a1 1 0 0 1-1.412-.083l-.013-.015a1 1 0 0 1 .083-1.411l2-1.778v-.001l5.671-5.04a3 3 0 0 1 3.986 0");
}
</style><g class="cuyn6tgcc"><path class="uq5r2pjip"/><path class="k6e4gsv2b"/></g>`,
		"fallback": "coolicons:house-alt-3-bulk",
	});
}

export default Component;
