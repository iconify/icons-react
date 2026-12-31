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
		"content": `<style>.gt-u0_b7a {
  stroke-opacity: 0.4;
  d: path("M14.2 5a2 2 0 1 0 4 0a2 2 0 0 0-4 0m3.1 6.2a1.85 1.85 0 1 0 3.7 0a1.85 1.85 0 0 0-3.7 0M21 3h-.01");
}

.kquq06blu {
  d: path("m13.823 11.553l1.566 3.13a3 3 0 0 1-1.342 4.026l-3.22 1.61a3 3 0 0 1-4.025-1.342l-3.13-6.26A3 3 0 0 1 5.013 8.69l3.22-1.61a3 3 0 0 1 4.025 1.342zm-5.858-.984l.009-.004a1.79 1.79 0 0 1 2.401.8l1.53 3.06a1.79 1.79 0 0 1-.8 2.401l-.01.005m0 0l-.009.004a1.79 1.79 0 0 1-2.401-.8l-1.53-3.06a1.79 1.79 0 0 1 .8-2.401l.01-.005");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}
</style><g class="nrj6p8qat"><path class="gt-u0_b7a"/><path class="kquq06blu"/></g>`,
		"fallback": "coolicons:soap-duocolor-round",
	});
}

export default Component;
