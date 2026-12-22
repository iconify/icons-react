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
		"content": `<style>.ezy8sabek {
  fill: currentColor;
  d: path("M17 7v1a5 5 0 0 1-.999 3H21a1 1 0 0 1 1 1a5 5 0 0 1-1.464 3.536A4.98 4.98 0 0 1 17 17h-1a5 5 0 0 1-3-.999V21a1 1 0 0 1-1 1a5 5 0 0 1-3.536-1.464A4.98 4.98 0 0 1 7 17v-1c0-1.083.348-2.134.999-3H3a1 1 0 0 1-1-1a5 5 0 0 1 1.464-3.536A4.98 4.98 0 0 1 7 7h1c1.083 0 2.134.348 3 .999V3a1 1 0 0 1 1-1a5 5 0 0 1 3.536 1.464A4.98 4.98 0 0 1 17 7");
}
</style><path class="ezy8sabek"/>`,
		"fallback": "coolicons:pinwheel-fill-sharp",
	});
}

export default Component;
