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
		"content": `<style>.d_xscv7pu {
  stroke-opacity: 0.4;
  d: path("M3 18a2 2 0 1 0 4 0a2 2 0 0 0-4 0m7 0a2 2 0 1 0 4 0a2 2 0 0 0-4 0m8-14v14a2 2 0 0 0 2 2h1m-7-9h4");
}

.d0sluycoc {
  d: path("M3 18v-5a2 2 0 0 1 2-2h9v7m-7 0h3m-4-7V6a2 2 0 0 1 2-2h.84a2 2 0 0 1 1.736 1.008L14 11");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}
</style><g class="nrj6p8qat"><path class="d_xscv7pu"/><path class="d0sluycoc"/></g>`,
		"fallback": "coolicons:forklift-duocolor-round",
	});
}

export default Component;
