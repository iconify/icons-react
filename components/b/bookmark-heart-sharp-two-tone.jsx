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

.o2sop_bbp {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M4 1L20 1C20.5523 1 21 1.4477 21 2L21 22C21 22.7247 20.2533 23.2057 19.5918 22.9129L12 19.5177L4.4082 22.9129C3.7467 23.2057 3 22.7247 3 22L3 2C3 1.4477 3.4477 1 4 1Z");
  stroke: none;
}

.w3zoymb-q {
  d: path("M4 2L20 2L20 22L12 18.4223L4 22L4 2ZM12 14C10.175 12.4846 8 11.1806 8 9.2361C8 8.0011 9.0745 7 10.4 7C11 7 11.537 7.2123 12 7.5833C12.463 7.2123 13 7 13.6 7C14.9255 7 16 8.0011 16 9.2361C16 11.1806 13.825 12.4846 12 14Z");
}
</style><g class="gp_8x1bzb"><path class="o2sop_bbp"/><path class="w3zoymb-q"/></g>`,
		"fallback": "keyline-icons:bookmark-heart-sharp-two-tone",
	});
}

export default Component;
