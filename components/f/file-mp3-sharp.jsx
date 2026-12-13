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

.peqlv9scz {
  stroke-width: var(--svg-stroke-width--1-5px, 1.5px);
  d: path("M1.75 23L1.75 15.25L4.3462 19.59L6.9423 15.25L6.9423 23M10.442 23L10.442 15.25L12.566 15.25C13.6871 15.25 14.596 16.1589 14.596 17.28C14.596 18.4011 13.6871 19.31 12.566 19.31L10.442 19.31M17.658 15.25L22.042 15.25L20.069 18.05C21.523 18.05 22.25 19.1 22.25 20.15C22.25 21.317 21.315 22.25 20.173 22.25C19.238 22.25 18.511 21.783 18.096 21.083L17.9861 20.8977");
}

.zn02t1n3o {
  d: path("M4 12L4 2L14 2L20 8L20 12M14 2L14 8L20 8");
}
</style><g class="gp_8x1bzb"><path class="zn02t1n3o"/><path class="peqlv9scz"/></g>`,
		"fallback": "keyline-icons:file-mp3-sharp",
	});
}

export default Component;
