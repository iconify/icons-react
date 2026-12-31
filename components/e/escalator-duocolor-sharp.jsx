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
		"content": `<style>.ioflw9bub {
  d: path("M3 17h5l9-9h4v4h-2l-9 9H3z");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.t9r1d88-d {
  stroke-opacity: 0.4;
  d: path("M5 5a2 2 0 1 0 4 0a2 2 0 0 0-4 0m2 5v3");
}
</style><g class="nrj6p8qat"><path class="t9r1d88-d"/><path class="ioflw9bub"/></g>`,
		"fallback": "coolicons:escalator-duocolor-sharp",
	});
}

export default Component;
