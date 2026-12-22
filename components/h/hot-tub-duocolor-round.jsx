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

.n_-fzib_h {
  d: path("M3 13h18M4 13v3a4 4 0 0 0 4 4h8a4 4 0 0 0 4-4v-3M8 13v7m4-7v7m4-7v7");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}
</style><g class="nrj6p8qat"><path class="iur1gcbzp"/><path class="n_-fzib_h"/></g>`,
		"fallback": "coolicons:hot-tub-duocolor-round",
	});
}

export default Component;
