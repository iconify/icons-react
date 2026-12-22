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
		"content": `<style>.audwydgso {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M11.471 21H4V9h16v2.245M8 9V7a4 4 0 0 1 8 0v2m4 11a2.828 2.828 0 1 1-4-4a2.828 2.828 0 0 1 4 4m0 0l2 2");
}

.ft5dv1b6b {
  fill: none;
}

.xw13_ebnh {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M20 11.245h-.956a6.83 6.83 0 0 0-7.573 8.777V21H4V9h16Z");
}
</style><g class="ft5dv1b6b"><path class="xw13_ebnh"/><path class="audwydgso"/></g>`,
		"fallback": "coolicons:lock-search-corner-duotone-sharp",
	});
}

export default Component;
