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
		"content": `<style>.c_elexb_b {
  d: path("m4.335 8.476l.002-.002l6.999-6.221a1 1 0 0 1 1.328 0l6.999 6.221l.002.002l1.999 1.777a.999.999 0 1 1-1.328 1.494L20 11.449V21a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-9.551l-.336.298a.999.999 0 1 1-1.328-1.494ZM6 9.671V20h12V9.671l-6-5.333Z");
}

.cuyn6tgcc {
  fill: currentColor;
}

.sq8cw3bgr {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("m12.664 2.253l9 8a1 1 0 0 1 .334.688a1 1 0 0 1-.251.723l-.013.015a1 1 0 0 1-1.412.083L20 11.476V21a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-9.524l-.322.286a1 1 0 0 1-1.412-.083l-.013-.015a1 1 0 0 1 .083-1.411l1.999-1.778h.001l7-6.222a1 1 0 0 1 1.328 0");
}
</style><g class="cuyn6tgcc"><path class="sq8cw3bgr"/><path class="c_elexb_b"/></g>`,
		"fallback": "coolicons:house-alt-3-bulk-sharp",
	});
}

export default Component;
