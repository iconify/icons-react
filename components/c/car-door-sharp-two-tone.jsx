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

.kqmr236ix {
  d: path("M2 21L2 11L3.8 3L11.4 3L22 11.6L22 21L2 21ZM2 11L21.26 11M5 15L10 15");
}

.y5r-mk6po {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M12 22L2 22C1.4477 22 1 21.5523 1 21L1 11C1 10.9262 1.0082 10.8525 1.0244 10.7805L2.8244 2.7805C2.9271 2.3242 3.3323 2 3.8 2L11.4 2C11.6294 2 11.8519 2.0789 12.03 2.2234L22.63 10.8234C22.8641 11.0133 23 11.2986 23 11.6L23 21C23 21.5523 22.5523 22 22 22Z");
  stroke: none;
}
</style><g class="gp_8x1bzb"><path class="y5r-mk6po"/><path class="kqmr236ix"/></g>`,
		"fallback": "keyline-icons:car-door-sharp-two-tone",
	});
}

export default Component;
