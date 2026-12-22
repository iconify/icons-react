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
		"content": `<style>.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.oqnc1cbmv {
  d: path("M9 12a3 3 0 1 0 6 0a3 3 0 0 0-6 0M3 5a2 2 0 1 0 4 0a2 2 0 0 0-4 0m0 14a2 2 0 1 0 4 0a2 2 0 0 0-4 0M17 5a2 2 0 1 0 4 0a2 2 0 0 0-4 0m0 14a2 2 0 1 0 4 0a2 2 0 0 0-4 0");
}

.rvu3gfntz {
  stroke-opacity: 0.4;
  d: path("M9.879 9.879L7 7m2.879 7.121L7 17m7.121-7.121L17 7m-2.879 7.121L17 17");
}
</style><g class="nrj6p8qat"><path class="rvu3gfntz"/><path class="oqnc1cbmv"/></g>`,
		"fallback": "coolicons:network-hub-duocolor-round",
	});
}

export default Component;
