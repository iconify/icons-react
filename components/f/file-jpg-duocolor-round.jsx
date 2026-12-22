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
		"content": `<style>.cp6xajd1s {
  stroke-opacity: 0.4;
  d: path("M7 15v4c0 1.1-.9 2-2 2s-2-.9-2-2m7 2v-6m0 0h2c1.1 0 2 .9 2 2s-.9 2-2 2h-2m11-4h-2c-1.1 0-2 .9-2 2v2c0 1.1.9 2 2 2h2v-3h-1");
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
</style><g class="nrj6p8qat"><path class="cp6xajd1s"/><path class="t-7gy78_d"/></g>`,
		"fallback": "coolicons:file-jpg-duocolor-round",
	});
}

export default Component;
