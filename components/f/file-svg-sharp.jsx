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

.kfmbucbcc {
  stroke-width: var(--svg-stroke-width--1-5px, 1.5px);
  d: path("M6.6344 16.668L6.5869 16.533C6.3 15.717 5.5332 15.25 4.6714 15.25C3.6168 15.25 2.755 16.067 2.755 17.117C2.755 19.567 6.5869 17.933 6.5869 20.383C6.5869 21.433 5.7251 22.25 4.6714 22.25C3.8087 22.25 3.0429 21.783 2.755 20.967L2.7072 20.8317M10.0543 15.1345L12.002 22.25L13.9497 15.1345M21.099 16.3906L20.9937 16.208C20.5603 15.4562 19.6759 15.0896 18.8379 15.3142C17.9998 15.5389 17.4173 16.2988 17.4178 17.1667L17.4178 20.3333C17.4178 21.3919 18.2756 22.25 19.3339 22.25C20.3921 22.25 21.25 21.3919 21.25 20.3333L21.25 19.1L19.267 19.1");
}

.zn02t1n3o {
  d: path("M4 12L4 2L14 2L20 8L20 12M14 2L14 8L20 8");
}
</style><g class="gp_8x1bzb"><path class="zn02t1n3o"/><path class="kfmbucbcc"/></g>`,
		"fallback": "keyline-icons:file-svg-sharp",
	});
}

export default Component;
