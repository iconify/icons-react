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
		"content": `<style>.fmdfjbcbb {
  d: path("M5 11V3h8m6 6v2m-6-8l6 6m-6-6v6h6");
}

.m7o6xjmyv {
  stroke-opacity: 0.4;
  d: path("M7 15H5c-1.1 0-2 .9-2 2v2c0 1.1.9 2 2 2h2m3 0v-6m0 0h2c1.1 0 2 .9 2 2s-.9 2-2 2h-2m7 2v-6m0 0h2c1.1 0 2 .9 2 2s-.9 2-2 2h-2");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}
</style><g class="nrj6p8qat"><path class="m7o6xjmyv"/><path class="fmdfjbcbb"/></g>`,
		"fallback": "coolicons:file-cpp-duocolor-sharp",
	});
}

export default Component;
