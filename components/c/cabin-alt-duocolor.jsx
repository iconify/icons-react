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
		"content": `<style>.bor9f05dl {
  d: path("m3 11l7.671-6.819a2 2 0 0 1 2.658 0L21 11m-2-1.778V19a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V9.222m12-1.778V3");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.q8fnpdb5t {
  stroke-opacity: 0.4;
  d: path("M5 11h14m-9 10v-4a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v4");
}
</style><g class="nrj6p8qat"><path class="q8fnpdb5t"/><path class="bor9f05dl"/></g>`,
		"fallback": "coolicons:cabin-alt-duocolor",
	});
}

export default Component;
