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

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.zx6y83b7e {
  stroke-opacity: 0.4;
  d: path("M3 21v-6m0 0h2c1.1 0 2 .9 2 2s-.9 2-2 2H3m7-4h1q3 0 3 3t-3 3h-1Zm7 6v-6h4m-4 3h3");
}
</style><g class="nrj6p8qat"><path class="zx6y83b7e"/><path class="fmdfjbcbb"/></g>`,
		"fallback": "coolicons:file-pdf-duocolor-sharp",
	});
}

export default Component;
