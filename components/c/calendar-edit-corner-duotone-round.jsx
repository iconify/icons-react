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
		"content": `<style>.euzrfb6uy {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M10 21H8a4 4 0 0 1-4-4V9a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v.02M4 9h16M8 3v2m8-2v2m-2 16v-3l3.293-3.293a1 1 0 0 1 1.414 0l1.586 1.586a1 1 0 0 1 0 1.414L17 21z");
}

.ft5dv1b6b {
  fill: none;
}

.o2k2b3b1y {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M16 5a4 4 0 0 1 4 4v.02l-1 .005l-2.737 1.365a4 4 0 0 0-1.095.778l-4 4A4 4 0 0 0 10 18v3H8a4 4 0 0 1-4-4V9a4 4 0 0 1 4-4Zm-2 13l3.293-3.293a1 1 0 0 1 1.414 0l1.586 1.586a1 1 0 0 1 0 1.414L17 21h-3Z");
}
</style><g class="ft5dv1b6b"><path class="o2k2b3b1y"/><path class="euzrfb6uy"/></g>`,
		"fallback": "coolicons:calendar-edit-corner-duotone-round",
	});
}

export default Component;
