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
		"content": `<style>.cj3d8ddbl {
  stroke-width: var(--svg-stroke-width--1-5px, 1.5px);
  d: path("M1.75 22.25L1.75 15.25L4.3462 19.59L6.9423 15.25L6.9423 22.25M10.442 22.25L10.442 15.25L12.566 15.25C13.6871 15.25 14.596 16.1589 14.596 17.28C14.596 18.4011 13.6871 19.31 12.566 19.31L10.442 19.31M18.408 15.25L22.042 15.25L20.069 18.05C21.523 18.05 22.25 19.1 22.25 20.15C22.25 21.317 21.315 22.25 20.173 22.25C19.238 22.25 18.511 21.783 18.096 21.083");
}

.dx5035b7o {
  fill: currentColor;
  fill-rule: evenodd;
  d: path("M14 1C14.2652 1 14.5195 1.1054 14.707 1.293L20.707 7.293C20.8946 7.4805 21 7.7348 21 8V11C21 11.5523 20.5523 12 20 12H4C3.4477 12 3 11.5523 3 11V6C3 3.2386 5.2386 1 8 1H14ZM14 5C14 6.6568 15.3431 8 17 8L18.5858 8L14 3.4142L14 5Z");
  stroke: none;
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}
</style><g class="nrj6p8qat"><path clip-rule="evenodd" class="dx5035b7o"/><path class="cj3d8ddbl"/></g>`,
		"fallback": "keyline-icons:file-mp3-fill",
	});
}

export default Component;
