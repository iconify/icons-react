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

.mnnfsub1g {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M11.3857 2.2071C11.7469 1.926 12.253 1.926 12.6142 2.2071L23 10.2891L21.7714 11.8673L21 11.2667L21 21.0001C20.9999 21.5523 20.5522 22.0001 20 22.0001L4 22.0001C3.4478 22.0001 3.0001 21.5523 3 21.0001L3 11.2667L2.2285 11.8673L1 10.2891Z");
  stroke: none;
}

.uvgw6fvdp {
  d: path("M1.6141 11.0785L12 2.9963L22.3859 11.0785M4 9.2218L4 21L20 21L20 9.2218M14 13.5C14 14.8807 12.8807 16 11.5 16C10.1193 16 9 14.8807 9 13.5C9 12.1193 10.1193 11 11.5 11C12.8807 11 14 12.1193 14 13.5ZM13.2678 15.2678L15.2929 17.2929");
}
</style><g class="gp_8x1bzb"><path class="mnnfsub1g"/><path class="uvgw6fvdp"/></g>`,
		"fallback": "keyline-icons:house-search-sharp-two-tone",
	});
}

export default Component;
