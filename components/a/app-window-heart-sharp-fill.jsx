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
		"content": `<style>.g5q8dc-uf {
  fill: currentColor;
  d: path("M17 21C15.175 19.4846 13 18.1806 13 16.2361C13 15.0011 14.0745 14 15.4 14C16 14 16.537 14.2123 17 14.5833C17.463 14.2123 18 14 18.6 14C19.9255 14 21 15.0011 21 16.2361C21 18.1806 18.825 19.4846 17 21ZM8 7C8 7.5523 7.5523 8 7 8C6.4477 8 6 7.5523 6 7C6 6.4477 6.4477 6 7 6C7.5523 6 8 6.4477 8 7ZM12 7C12 7.5523 11.5523 8 11 8C10.4477 8 10 7.5523 10 7C10 6.4477 10.4477 6 11 6C11.5523 6 12 6.4477 12 7ZM16 7C16 7.5523 15.5523 8 15 8C14.4477 8 14 7.5523 14 7C14 6.4477 14.4477 6 15 6C15.5523 6 16 6.4477 16 7Z");
  stroke: none;
}

.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.x45bvabfn {
  d: path("M11.386 21L3 21L3 3L21 3L21 11M17 21C15.175 19.4846 13 18.1806 13 16.2361C13 15.0011 14.0745 14 15.4 14C16 14 16.537 14.2123 17 14.5833C17.463 14.2123 18 14 18.6 14C19.9255 14 21 15.0011 21 16.2361C21 18.1806 18.825 19.4846 17 21Z");
}
</style><g class="gp_8x1bzb"><path class="g5q8dc-uf"/><path class="x45bvabfn"/></g>`,
		"fallback": "keyline-icons:app-window-heart-sharp-fill",
	});
}

export default Component;
