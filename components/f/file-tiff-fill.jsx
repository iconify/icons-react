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
		"content": `<style>.dx5035b7o {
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

.t6hrp_l8r {
  stroke-width: var(--svg-stroke-width--1-5px, 1.5px);
  d: path("M1.75 15.25L5.0833 15.25M3.4166 15.25L3.4166 22.25M8.5829 15.25L8.5829 22.25M15.4161 15.25L12.0828 15.25L12.0828 22.25M12.0828 18.75L14.7498 18.75M22.25 15.25L18.9167 15.25L18.9167 22.25M18.9167 18.75L21.5837 18.75");
}
</style><g class="nrj6p8qat"><path clip-rule="evenodd" class="dx5035b7o"/><path class="t6hrp_l8r"/></g>`,
		"fallback": "keyline-icons:file-tiff-fill",
	});
}

export default Component;
