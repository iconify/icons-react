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

.q6z8udbga {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M10 21H4V9h12M8 9V7a4 4 0 0 1 8 0v2m-2 12v-3l4-4l3 3l-4 4Z");
}

.vfc8x00_b {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M10 18v3H4V9h12l-.69 1.896a1 1 0 0 1-.231.361l-3.911 3.911A4 4 0 0 0 10 18m4 0l4-4l3 3l-4 4h-3Z");
}
</style><g class="ft5dv1b6b"><path class="vfc8x00_b"/><path class="q6z8udbga"/></g>`,
		"fallback": "coolicons:lock-edit-corner-duotone-sharp",
	});
}

export default Component;
