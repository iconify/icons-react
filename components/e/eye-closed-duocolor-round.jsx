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
		"content": `<style>.kh8hnuh9v {
  stroke-opacity: 0.4;
  d: path("m6 12l-2 3m6-1l-1 3m5-3l1 3m3-5l2 3");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.qoxprfqjk {
  d: path("M21 8A9.75 9.75 0 0 1 3 8");
}
</style><g class="nrj6p8qat"><path class="kh8hnuh9v"/><path class="qoxprfqjk"/></g>`,
		"fallback": "coolicons:eye-closed-duocolor-round",
	});
}

export default Component;
