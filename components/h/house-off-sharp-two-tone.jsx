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
		"content": `<style>.au3g78hak {
  d: path("M1.6141 11.0785L2 10.7782L6.9366 6.9366M4 9.2218L4 21L20 21L20 20M1.7071 1.7071L22.2929 22.2929");
}

.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.h8d7fbcfn {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M21 21C20.9999 21.5523 20.5522 22.0001 20 22.0001L4 22.0001C3.4478 22.0001 3.0001 21.5523 3 21.0001L3 11.2667L2.2285 11.8673L1 10.2891L6.2239 6.2239ZM8.2805 4.6236L11.3857 2.2071C11.7469 1.926 12.253 1.926 12.6142 2.2071L23 10.2891L21.7714 11.8673L21 11.2667L21 17.3431Z");
  stroke: none;
}
</style><g class="gp_8x1bzb"><path class="h8d7fbcfn"/><path class="au3g78hak"/></g>`,
		"fallback": "keyline-icons:house-off-sharp-two-tone",
	});
}

export default Component;
