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
		"content": `<style>.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.r0iddnljk {
  d: path("M8 8L16 8L16 16L8 16ZM8.2 8.2L4.7071 4.7071M15.8 8.2L19.2929 4.7071M15.8 15.8L19.2929 19.2929M8.2 15.8L4.7071 19.2929");
}

.u_iufib1z {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M2 3C2 2.4477 2.4477 2 3 2L21 2C21.5523 2 22 2.4477 22 3L22 21C22 21.5523 21.5523 22 21 22L3 22C2.4477 22 2 21.5523 2 21Z");
  stroke: none;
}
</style><g class="gp_8x1bzb"><path class="u_iufib1z"/><path class="r0iddnljk"/></g>`,
		"fallback": "keyline-icons:square-inset-sharp-duotone",
	});
}

export default Component;
