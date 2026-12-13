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

.jdtnks4ad {
  stroke-width: var(--svg-stroke-width--1-5px, 1.5px);
  d: path("M1.75 15.25L2.892 22.25L4.3462 17.7L5.8 22.25L6.9423 15.25M10.4421 22.25L12.0191 15.25L13.0191 15.25L14.5959 22.25M10.8441 20.466L14.1941 20.466M18.0961 15.25L20.1731 22.25L22.25 15.25");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}
</style><g class="nrj6p8qat"><path clip-rule="evenodd" class="dx5035b7o"/><path class="jdtnks4ad"/></g>`,
		"fallback": "keyline-icons:file-wav-fill",
	});
}

export default Component;
