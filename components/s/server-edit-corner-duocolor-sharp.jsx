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
		"content": `<style>.c2-9wyqkk {
  d: path("M3 4h18v6H3zm7 16H3v-6h8.344M7 7zm0 10z");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.nx4e6--5o {
  stroke-opacity: 0.4;
  d: path("M14 21v-3l4-4l3 3l-4 4Z");
}
</style><g class="nrj6p8qat"><path class="nx4e6--5o"/><path class="c2-9wyqkk"/></g>`,
		"fallback": "coolicons:server-edit-corner-duocolor-sharp",
	});
}

export default Component;
