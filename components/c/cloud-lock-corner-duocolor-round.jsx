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
		"content": `<style>.m35j1lreh {
  d: path("M11 19H7A5 5 0 0 1 7 9c1.911-6.688 10.213-6.073 10.948.974");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.ykwse2b1c {
  stroke-opacity: 0.4;
  d: path("M15 19a2 2 0 0 1 2-2h2a2 2 0 1 1 0 4h-2a2 2 0 0 1-2-2m1-2v-1a2 2 0 1 1 4 0v1");
}
</style><g class="nrj6p8qat"><path class="ykwse2b1c"/><path class="m35j1lreh"/></g>`,
		"fallback": "coolicons:cloud-lock-corner-duocolor-round",
	});
}

export default Component;
