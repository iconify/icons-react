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
		"content": `<style>.n6pgqo31s {
  stroke-opacity: 0.4;
  d: path("M9 7a3 3 0 0 1 6 0c0 2.5-3 2.5-3 5");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.pbusc4bbw {
  d: path("m12 12l6.888 2.134A3 3 0 0 1 18 20H6a3 3 0 0 1-.888-5.866Z");
}
</style><g class="nrj6p8qat"><path class="n6pgqo31s"/><path class="pbusc4bbw"/></g>`,
		"fallback": "coolicons:hanger-duocolor-round",
	});
}

export default Component;
