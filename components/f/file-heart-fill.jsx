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
		"content": `<style>.ld4g-ubyq {
  d: path("M16 22C14.175 20.4846 12 19.1806 12 17.2361C12 16.0011 13.0745 15 14.4 15C15 15 15.537 15.2123 16 15.5833C16.463 15.2123 17 15 17.6 15C18.9255 15 20 16.0011 20 17.2361C20 19.1806 17.825 20.4846 16 22Z");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.r_2--_i1l {
  fill: currentColor;
  fill-rule: evenodd;
  d: path("M14 1C14.2652 1 14.5195 1.1054 14.707 1.293L20.707 7.293C20.8946 7.4805 21 7.7348 21 8L21 11C21 11.5523 20.5523 12 20 12L12 12C10.3431 12 9 13.3431 9 15L9 22C9 22.5523 8.5523 23 8 23C5.2386 23 3 20.7614 3 18L3 6C3 3.2386 5.2386 1 8 1ZM14 5C14 6.6568 15.3431 8 17 8L18.5859 8L14 3.4141Z");
  stroke: none;
}
</style><g class="nrj6p8qat"><path clip-rule="evenodd" class="r_2--_i1l"/><path class="ld4g-ubyq"/></g>`,
		"fallback": "keyline-icons:file-heart-fill",
	});
}

export default Component;
