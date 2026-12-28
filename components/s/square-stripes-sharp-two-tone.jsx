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
		"content": `<style>.erw8jsb3x {
  d: path("M3 3L21 3L21 21L3 21ZM3 12L12 3M3 18L18 3M6 21L21 6M12 21L21 12");
}

.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.u_iufib1z {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M2 3C2 2.4477 2.4477 2 3 2L21 2C21.5523 2 22 2.4477 22 3L22 21C22 21.5523 21.5523 22 21 22L3 22C2.4477 22 2 21.5523 2 21Z");
  stroke: none;
}
</style><g class="gp_8x1bzb"><path class="u_iufib1z"/><path class="erw8jsb3x"/></g>`,
		"fallback": "keyline-icons:square-stripes-sharp-two-tone",
	});
}

export default Component;
