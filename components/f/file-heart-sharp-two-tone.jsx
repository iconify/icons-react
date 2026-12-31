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

.lp435nbus {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M14 1C14.2652 1 14.5195 1.1055 14.707 1.293L20.707 7.293C20.8945 7.4805 21 7.7348 21 8L21 11C21 11.5523 20.5523 12 20 12L9 12L9 22C9 22.5523 8.5523 23 8 23L4 23C3.4477 23 3 22.5523 3 22L3 2C3 1.4477 3.4477 1 4 1Z");
  stroke: none;
}

.ne3ytgroq {
  d: path("M20 12L20 8L14 2L4 2L4 22L9 22M14 2L14 8L20 8M16 22C14.175 20.4846 12 19.1806 12 17.2361C12 16.0011 13.0745 15 14.4 15C15 15 15.537 15.2123 16 15.5833C16.463 15.2123 17 15 17.6 15C18.9255 15 20 16.0011 20 17.2361C20 19.1806 17.825 20.4846 16 22Z");
}
</style><g class="gp_8x1bzb"><path class="lp435nbus"/><path class="ne3ytgroq"/></g>`,
		"fallback": "keyline-icons:file-heart-sharp-two-tone",
	});
}

export default Component;
