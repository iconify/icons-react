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
		"content": `<style>.ahhqo1b4s {
  d: path("M1.7071 1.7071L22.2929 22.2929");
}

.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.y9clfyw5w {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M10 10L3.0549 10C3.2582 8.1614 4.0152 6.4898 5.1556 5.1556ZM16 16L1 16L1 12L12 12ZM21 21C21 21.5523 20.5523 22 20 22L4 22C3.4477 22 3 21.5523 3 21L3 18L18 18ZM7.1039 3.447C8.513 2.5317 10.1944 2 12 2C16.6326 2 20.4476 5.5 20.9451 10L13.6569 10ZM15.6569 12L23 12L23 16L19.6569 16Z");
  stroke: none;
}
</style><g class="gp_8x1bzb"><path class="y9clfyw5w"/><path class="ahhqo1b4s"/></g>`,
		"fallback": "keyline-icons:hamburger-off-sharp-duotone",
	});
}

export default Component;
