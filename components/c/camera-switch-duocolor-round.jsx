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

.qf0cwgb3d {
  d: path("m7 7l2-2c.64-.64 1.36-1 2-1h2c.64 0 1.36.36 2 1l2 2a4 4 0 0 1 4 4v5a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4v-5a4 4 0 0 1 4-4");
}

.zk9pwx92l {
  stroke-opacity: 0.4;
  d: path("M15 15a3.605 3.605 0 0 1-6 0m2 0H9v2m0-6a3.605 3.605 0 0 1 6 0m-2 0h2V9");
}
</style><g class="nrj6p8qat"><path class="zk9pwx92l"/><path class="qf0cwgb3d"/></g>`,
		"fallback": "coolicons:camera-switch-duocolor-round",
	});
}

export default Component;
