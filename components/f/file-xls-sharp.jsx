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

.n8ou3bj9q {
  stroke-width: var(--svg-stroke-width--1-5px, 1.5px);
  d: path("M2.6579 15.0726L6.6834 22.4274M6.6834 15.0726L2.6579 22.4274M10.084 14.5L10.084 22.25L14.6653 22.25M21.2925 16.668L21.245 16.533C20.9582 15.717 20.1916 15.25 19.33 15.25C18.2766 15.25 17.4141 16.067 17.4141 17.117C17.4141 19.567 21.245 17.933 21.245 20.383C21.245 21.433 20.3835 22.25 19.33 22.25C18.4675 22.25 17.7019 21.783 17.4141 20.967L17.3663 20.8317");
}

.zn02t1n3o {
  d: path("M4 12L4 2L14 2L20 8L20 12M14 2L14 8L20 8");
}
</style><g class="gp_8x1bzb"><path class="zn02t1n3o"/><path class="n8ou3bj9q"/></g>`,
		"fallback": "keyline-icons:file-xls-sharp",
	});
}

export default Component;
