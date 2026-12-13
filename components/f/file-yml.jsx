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

.npxuxy9pg {
  stroke-width: var(--svg-stroke-width--1-5px, 1.5px);
  d: path("M1.75 15.25L3.8269 18.75L5.9039 15.25M3.8269 18.75L3.8269 22.25M9.4041 22.25L9.4041 15.25L12.0002 19.59L14.5964 15.25L14.5964 22.25M18.0961 15.25L18.0961 22.25L22.25 22.25");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}
</style><g class="nrj6p8qat"><path class="a8tf071ib"/><path class="npxuxy9pg"/></g>`,
		"fallback": "keyline-icons:file-yml",
	});
}

export default Component;
