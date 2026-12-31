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
		"content": `<style>.eebz3t6om {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M7 3h6a4 4 0 0 1 4 4v6a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4");
}

.ft5dv1b6b {
  fill: none;
}

.s--1t0b9f {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M3 7a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v6a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Zm14 0h2a2 2 0 0 1 2 2v8a4 4 0 0 1-4 4H9a2 2 0 0 1-2-2v-2m0 1h6a5 5 0 0 0 5-5V7M7 19h7a5 5 0 0 0 5-5V7M7.5 20H15a5 5 0 0 0 5-5V7.5");
}
</style><g class="ft5dv1b6b"><path class="eebz3t6om"/><path class="s--1t0b9f"/></g>`,
		"fallback": "coolicons:drop-shadow-duotone-round",
	});
}

export default Component;
