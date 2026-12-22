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
		"content": `<style>.di31bpbsi {
  d: path("m3 9l1-3c.5-1.5 1.5-3 3-3h10c1.5 0 2.5 1.5 3 3l1 3v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4z");
}

.gt415ab-s {
  stroke-opacity: 0.4;
  d: path("M3 9h3c1.28 0 2.36.36 3 1s1.72 1 3 1s2.36-.36 3-1s1.72-1 3-1h3M3 15h3c1.28 0 2.36.36 3 1s1.72 1 3 1s2.36-.36 3-1s1.72-1 3-1h3");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}
</style><g class="nrj6p8qat"><path class="gt415ab-s"/><path class="di31bpbsi"/></g>`,
		"fallback": "coolicons:inboxes-duocolor-round",
	});
}

export default Component;
