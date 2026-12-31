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
		"content": `<style>.enih7cc0m {
  stroke-opacity: 0.4;
  d: path("M7 14h10");
}

.hou9x7ygi {
  d: path("M10 7V4a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v3c0 2 3 3 3 6v5a3 3 0 0 1-3 3h-4a3 3 0 0 1-3-3v-5c0-3 3-4 3-6m0 0h4");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}
</style><g class="nrj6p8qat"><path class="enih7cc0m"/><path class="hou9x7ygi"/></g>`,
		"fallback": "coolicons:bottle-duocolor-round",
	});
}

export default Component;
