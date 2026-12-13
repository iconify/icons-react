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
		"content": `<style>.boww3c22g {
  stroke-width: var(--svg-stroke-width--1-5px, 1.5px);
  d: path("M1.75 22.25L1.75 15.25L3.874 15.25C4.9951 15.25 5.9039 16.1589 5.9039 17.28C5.9039 18.4011 4.9951 19.31 3.874 19.31L1.75 19.31M4.035 19.31L5.9038 22.25M9.4039 22.25L10.9809 15.25L11.9808 15.25L13.5577 22.25M9.8059 20.466L13.1558 20.466M17.0578 15.25L18.1998 22.25L19.6539 17.7L21.1077 22.25L22.25 15.25");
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
</style><g class="nrj6p8qat"><path clip-rule="evenodd" class="dx5035b7o"/><path class="boww3c22g"/></g>`,
		"fallback": "keyline-icons:file-raw-fill",
	});
}

export default Component;
