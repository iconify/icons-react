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
		"content": `<style>.jv8_k_ber {
  stroke-opacity: 0.4;
  d: path("M7 15H5c-1.1 0-2 .9-2 2v2c0 1.1.9 2 2 2h2m7-6h-2c-2.667 0-2.667 3 0 3s2.667 3 0 3h-2m11-6h-2c-2.667 0-2.667 3 0 3s2.667 3 0 3h-2");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.t-7gy78_d {
  d: path("M5 11V7a4 4 0 0 1 4-4h4m6 6v2m-6-8l6 6m-6-6v4a2 2 0 0 0 2 2h4");
}
</style><g class="nrj6p8qat"><path class="jv8_k_ber"/><path class="t-7gy78_d"/></g>`,
		"fallback": "coolicons:file-css-duocolor-round",
	});
}

export default Component;
