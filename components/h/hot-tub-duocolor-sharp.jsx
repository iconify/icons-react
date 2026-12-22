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
		"content": `<style>.iur1gcbzp {
  stroke-opacity: 0.4;
  d: path("M6 9q1.334-1.5 0-3t0-3m6 6q1.334-1.5 0-3t0-3m6 6q1.334-1.5 0-3t0-3");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.rrmtbac-v {
  d: path("M3 13h18M4 13v7h16v-7M8 13v7m4-7v7m4-7v7");
}
</style><g class="nrj6p8qat"><path class="iur1gcbzp"/><path class="rrmtbac-v"/></g>`,
		"fallback": "coolicons:hot-tub-duocolor-sharp",
	});
}

export default Component;
