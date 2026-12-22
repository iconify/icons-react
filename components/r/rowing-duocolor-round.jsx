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
		"content": `<style>.g415d6b2w {
  d: path("m4 17l-1-3h18l-1 3M7 9l2 5M7 9l6 1m-1-3l4 12M2 20c.5.5 1 1 2 1c2 0 2-2 4-2s2 2 4 2s2-2 4-2s2 2 4 2c1 0 1.5-.5 2-1");
}

.jw9sggb3s {
  stroke-opacity: 0.4;
  d: path("M5 4a1 1 0 1 0 2 0a1 1 0 0 0-2 0");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}
</style><g class="nrj6p8qat"><path class="jw9sggb3s"/><path class="g415d6b2w"/></g>`,
		"fallback": "coolicons:rowing-duocolor-round",
	});
}

export default Component;
