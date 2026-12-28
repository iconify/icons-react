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
		"content": `<style>.ekgp4epzf {
  d: path("M2 19L2 11L3.4488 4.561C3.6541 3.6484 4.4646 3 5.4 3L10.3361 3C11.0244 3 11.6917 3.2367 12.2262 3.6703L21.4451 11.1498C21.7961 11.4346 22 11.8625 22 12.3146L22 18C22 19.6569 20.6569 21 19 21L4 21C2.8954 21 2 20.1046 2 19ZM2 11L21.2 11M6 15L9 15");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.x-u_wrbzz {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M11.5 22L4 22C2.3431 22 1 20.6569 1 19L1 11C1 10.9262 1.0082 10.8525 1.0244 10.7805L2.4732 4.3415C2.7811 2.9726 3.9969 2 5.4 2L10.3361 2C11.2539 2 12.1436 2.3156 12.8562 2.8937L22.0751 10.3732C22.6602 10.8479 23 11.5611 23 12.3146L23 18C23 20.2092 21.2092 22 19 22Z");
  stroke: none;
}
</style><g class="nrj6p8qat"><path class="x-u_wrbzz"/><path class="ekgp4epzf"/></g>`,
		"fallback": "keyline-icons:car-door-two-tone",
	});
}

export default Component;
