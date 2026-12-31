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
		"content": `<style>.dc374ybat {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M9.25 10.5a3.536 3.536 0 1 1-5 5.001a3.536 3.536 0 0 1 5-5.001");
}

.ft5dv1b6b {
  fill: none;
}

.l_1nvfbdg {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M9.25 10.5a3.536 3.536 0 1 0-5 5a3.536 3.536 0 0 0 5-5m0 0l7.5-7.5m-2.66 2.66l2.5 2.5M15.5 4.25l2.5 2.5M21 20a3.605 3.605 0 0 1-6 0m2 0h-2v2m0-6a3.605 3.605 0 0 1 6 0m-2 0h2v-2");
}
</style><g class="ft5dv1b6b"><path class="dc374ybat"/><path class="l_1nvfbdg"/></g>`,
		"fallback": "coolicons:key-sync-corner-duotone-sharp",
	});
}

export default Component;
