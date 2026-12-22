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

.n4k__-qqf {
  stroke-opacity: 0.4;
  d: path("M6 21v-6l2 3l2-3v6m4-6h1q3 0 3 3t-3 3h-1Z");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}
</style><g class="nrj6p8qat"><path class="n4k__-qqf"/><path class="fmdfjbcbb"/></g>`,
		"fallback": "coolicons:file-md-duocolor-sharp",
	});
}

export default Component;
