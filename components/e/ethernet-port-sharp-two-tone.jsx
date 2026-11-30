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
		"content": `<style>.f-bx9juag {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M12 2L22 2C22.5523 2 23 2.4477 23 3L23 13C23 13.5523 22.5523 14 22 14L19 14L19 17C19 17.5523 18.5523 18 18 18L16 18L16 21C16 21.5523 15.5523 22 15 22L9 22C8.4477 22 8 21.5523 8 21L8 18L6 18C5.4477 18 5 17.5523 5 17L5 14L2 14C1.4477 14 1 13.5523 1 13L1 3C1 2.4477 1.4477 2 2 2Z");
  stroke: none;
}

.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.s5_846l8b {
  d: path("M2 3L22 3L22 13L18 13L18 17L15 17L15 21L9 21L9 17L6 17L6 13L2 13ZM6 3L6 8M10 3L10 8M14 3L14 8M18 3L18 8");
}
</style><g class="gp_8x1bzb"><path class="f-bx9juag"/><path class="s5_846l8b"/></g>`,
		"fallback": "keyline-icons:ethernet-port-sharp-two-tone",
	});
}

export default Component;
