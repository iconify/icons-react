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

.oi0bbn56n {
  d: path("m20 10l-7.106 3.553a2 2 0 0 1-1.788 0L4 10l7.106-3.553a2 2 0 0 1 1.788 0zM8 12v4c0 1.105 1.79 2 4 2s4-.895 4-2v-4");
}

.rrgtqqgqc {
  stroke-opacity: 0.4;
  d: path("M20 10v5");
}
</style><g class="nrj6p8qat"><path class="rrgtqqgqc"/><path class="oi0bbn56n"/></g>`,
		"fallback": "coolicons:graduation-cap-duocolor-round",
	});
}

export default Component;
