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

.oulebmvhw {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("m18.99 10.343l-.739.657a4.005 4.005 0 0 0-4.017 2.635a1 1 0 0 1-.599.599a4.01 4.01 0 0 0-2.1 5.778V21H8a4 4 0 0 1-4-4v-4a4 4 0 0 1 4-4h8a3.96 3.96 0 0 1 2.99 1.343");
}

.p79mrznqk {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M11.535 21H8a4 4 0 0 1-4-4v-4a4 4 0 0 1 4-4h8c1.19 0 2.258.519 3 1.343M8 9V7a4 4 0 0 1 8 0v2m-1 9h6m-3-3v6");
}
</style><g class="ft5dv1b6b"><path class="oulebmvhw"/><path class="p79mrznqk"/></g>`,
		"fallback": "coolicons:lock-plus-corner-duotone-round",
	});
}

export default Component;
