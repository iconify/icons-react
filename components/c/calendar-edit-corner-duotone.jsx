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

.h1dtnhbzn {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M10 21H6a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v2.012M4 9h16M8 3v2m8-2v2m-2 16v-3l3.293-3.293a1 1 0 0 1 1.414 0l1.586 1.586a1 1 0 0 1 0 1.414L17 21z");
}

.hn9hsubie {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M18 5a2 2 0 0 1 2 2v2.012l-1 .005l-2.739 1.373a4 4 0 0 0-1.093.778l-4 4A4 4 0 0 0 10 18v3H6a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Zm-4 13l3.293-3.293a1 1 0 0 1 1.414 0l1.586 1.586a1 1 0 0 1 0 1.414L17 21h-3Z");
}
</style><g class="ft5dv1b6b"><path class="hn9hsubie"/><path class="h1dtnhbzn"/></g>`,
		"fallback": "coolicons:calendar-edit-corner-duotone",
	});
}

export default Component;
