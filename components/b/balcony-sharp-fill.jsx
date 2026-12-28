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
		"content": `<style>.add7-r8cl {
  d: path("M1 14L23 14M1 22L23 22M4 14L4 22M9 14L9 22M15 14L15 22M20 14L20 22");
}

.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.lsw4df6dv {
  fill: currentColor;
  d: path("M11 11L6 11C5.4477 11 5 10.5523 5 10L5 8C5 4.134 8.134 1 12 1C15.866 1 19 4.134 19 8L19 10C19 10.5523 18.5523 11 18 11L13 11L13 3L11 3Z");
  stroke: none;
}
</style><g class="gp_8x1bzb"><path class="lsw4df6dv"/><path class="add7-r8cl"/></g>`,
		"fallback": "keyline-icons:balcony-sharp-fill",
	});
}

export default Component;
