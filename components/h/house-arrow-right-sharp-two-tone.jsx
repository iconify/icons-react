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
		"content": `<style>.azhu54vti {
  d: path("M1.6141 12.0785L2 11.7782L12 3.9963L12.3859 4.2966M4 10.2218L4 22L20 22L20 12L20 11M9 22L9 19C9 17.3431 10.3431 16 12 16C13.6569 16 15 17.3431 15 19L15 22M15 5L22 5M18.7071 1.7071L22 5L18.7071 8.2929");
}

.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.n_6e6tret {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M11.3857 3.207C11.7469 2.926 12.253 2.926 12.6142 3.207L13 3.5068L13 11L21 11L21 22C20.9999 22.5522 20.5522 23 20 23L4 23C3.4478 23 3.0001 22.5522 3 22L3 12.2666L2.2285 12.8672L1 11.2891Z");
  stroke: none;
}
</style><g class="gp_8x1bzb"><path class="n_6e6tret"/><path class="azhu54vti"/></g>`,
		"fallback": "keyline-icons:house-arrow-right-sharp-two-tone",
	});
}

export default Component;
