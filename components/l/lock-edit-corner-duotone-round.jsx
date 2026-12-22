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
		"content": `<style>.ft5dv1b6b {
  fill: none;
}

.hkvv7cppb {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M10 21H8a4 4 0 0 1-4-4v-4a4 4 0 0 1 4-4h8l-.825 2.048a1 1 0 0 1-.221.334l-3.786 3.786A4 4 0 0 0 10 18Zm4-3l3.293-3.293a1 1 0 0 1 1.414 0l1.586 1.586a1 1 0 0 1 0 1.414L17 21h-3Z");
}

.p2rpi65er {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M10 21H8a4 4 0 0 1-4-4v-4a4 4 0 0 1 4-4h8M8 9V7a4 4 0 0 1 8 0v2m-2 12v-3l3.293-3.293a1 1 0 0 1 1.414 0l1.586 1.586a1 1 0 0 1 0 1.414L17 21z");
}
</style><g class="ft5dv1b6b"><path class="hkvv7cppb"/><path class="p2rpi65er"/></g>`,
		"fallback": "coolicons:lock-edit-corner-duotone-round",
	});
}

export default Component;
