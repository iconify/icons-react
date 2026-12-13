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

.md0sl3bbs {
  stroke-width: var(--svg-stroke-width--1-5px, 1.5px);
  d: path("M1.75 22.25L1.75 15.25L4.3462 19.59L6.9423 15.25L6.9423 22.25M10.4421 15.25L12.519 15.25C13.6661 15.25 14.5959 16.1799 14.5959 17.3269L14.5959 20.1731C14.5959 21.3201 13.6661 22.25 12.519 22.25L10.4421 22.25ZM18.0961 15.25L22.25 22.25M22.25 15.25L18.0961 22.25");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}
</style><g class="nrj6p8qat"><path class="a8tf071ib"/><path class="md0sl3bbs"/></g>`,
		"fallback": "keyline-icons:file-mdx",
	});
}

export default Component;
