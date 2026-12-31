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
		"content": `<style>.gi65usn9x {
  d: path("M3 15a4 4 0 1 0 8 0a4 4 0 0 0-8 0m10 0a4 4 0 1 0 8 0a4 4 0 0 0-8 0");
}

.l865zcc8y {
  stroke-opacity: 0.4;
  d: path("m3.084 14.183l1.584-7.591A2 2 0 0 1 6.626 5H8m12.916 9.183l-1.584-7.591A2 2 0 0 0 17.374 5H16m-5 10h2");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}
</style><g class="nrj6p8qat"><path class="l865zcc8y"/><path class="gi65usn9x"/></g>`,
		"fallback": "coolicons:glasses-duocolor-round",
	});
}

export default Component;
