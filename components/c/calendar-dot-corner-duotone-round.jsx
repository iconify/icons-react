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

.rzgq2rb_l {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M11.291 21H8a4 4 0 0 1-4-4V9a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v2.071M4 9h16M8 3v2m8-2v2m-1 13a3 3 0 1 0 6 0a3 3 0 0 0-6 0");
}

.wytkmq6yq {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M20 9v2.071h-.959a7.01 7.01 0 0 0-7.75 8.948V21H8a4 4 0 0 1-4-4V9a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4");
}
</style><g class="ft5dv1b6b"><path class="wytkmq6yq"/><path class="rzgq2rb_l"/></g>`,
		"fallback": "coolicons:calendar-dot-corner-duotone-round",
	});
}

export default Component;
