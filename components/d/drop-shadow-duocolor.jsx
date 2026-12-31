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
		"content": `<style>.kzmn7_bfk {
  d: path("M3 5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z");
}

.n-24f1bdv {
  stroke-opacity: 0.4;
  d: path("M17 7h2a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2v-2m0 1h8a3 3 0 0 0 3-3V7M7 19h9a3 3 0 0 0 3-3V7M7.5 20H17a3 3 0 0 0 3-3V7.5");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}
</style><g class="nrj6p8qat"><path class="n-24f1bdv"/><path class="kzmn7_bfk"/></g>`,
		"fallback": "coolicons:drop-shadow-duocolor",
	});
}

export default Component;
