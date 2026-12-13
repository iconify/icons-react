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
		"content": `<style>.a8tf071ib {
  d: path("M4 11V6C4 3.79086 5.79086 2 8 2H14L20 8V11M14 2V5C14 6.65685 15.3431 8 17 8H20");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.qq65g5bkn {
  stroke-width: var(--svg-stroke-width--1-5px, 1.5px);
  d: path("M6.327 16.2068C5.8934 15.455 5.0088 15.0884 4.1705 15.313C3.3322 15.5377 2.7495 16.2976 2.75 17.1655L2.75 20.3321C2.7495 21.2 3.3322 21.9599 4.1705 22.1846C5.0088 22.4093 5.8934 22.0426 6.327 21.2908M13.916 16.5318C13.629 15.7158 12.862 15.2488 12 15.2488C10.946 15.2488 10.083 16.0658 10.083 17.1158C10.083 19.5658 13.916 17.9318 13.916 20.3818C13.916 21.4318 13.054 22.2488 12 22.2488C11.137 22.2488 10.37 21.7818 10.083 20.9658M21.25 16.5318C20.963 15.7158 20.196 15.2488 19.334 15.2488C18.28 15.2488 17.417 16.0658 17.417 17.1158C17.417 19.5658 21.25 17.9318 21.25 20.3818C21.25 21.4318 20.388 22.2488 19.334 22.2488C18.471 22.2488 17.705 21.7818 17.417 20.9658");
}
</style><g class="nrj6p8qat"><path class="a8tf071ib"/><path class="qq65g5bkn"/></g>`,
		"fallback": "keyline-icons:file-css",
	});
}

export default Component;
