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
		"content": `<style>.hy3y-vs8x {
  stroke-opacity: 0.4;
  d: path("M3 5c0-1.105 2.686-2 6-2s6 .895 6 2M9 7c-3.314 0-6-.895-6-2v8l2 1M3 9l2 1");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.z4ie5ybyl {
  d: path("M9 11c0 1.105 2.686 2 6 2s6-.895 6-2s-2.686-2-6-2s-6 .895-6 2m0 0v8c0 1.105 2.686 2 6 2s6-.895 6-2v-8M9 15c0 1.105 2.686 2 6 2s6-.895 6-2");
}
</style><g class="nrj6p8qat"><path class="hy3y-vs8x"/><path class="z4ie5ybyl"/></g>`,
		"fallback": "coolicons:coins-stack-duocolor-round",
	});
}

export default Component;
