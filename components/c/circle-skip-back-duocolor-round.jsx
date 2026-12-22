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
		"content": `<style>.cm9nkdbox {
  stroke-opacity: 0.4;
  d: path("m13.252 9.668l-1 1.5a1.5 1.5 0 0 0 0 1.664l1 1.5c.823 1.235 2.748.652 2.748-.832v-3c0-1.484-1.925-2.067-2.748-.832M8 9v6");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.q_a5zcbnk {
  d: path("M3 12a9 9 0 1 0 18 0a9 9 0 0 0-18 0");
}
</style><g class="nrj6p8qat"><path class="cm9nkdbox"/><path class="q_a5zcbnk"/></g>`,
		"fallback": "coolicons:circle-skip-back-duocolor-round",
	});
}

export default Component;
