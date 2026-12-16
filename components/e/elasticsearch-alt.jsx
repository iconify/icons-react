import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":48,"height":48};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.j4hptqbnl {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M21.348 18.798a21.5 21.5 0 0 1 0 10.4m-7.91-22.356a21.5 21.5 0 0 1 6.217 7.41m-.007 19.516a21.5 21.5 0 0 1-6.218 7.41");
}

.nf28hbc8t {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M4.86 24.008c0 1.859.261 3.654.705 5.375h26.17a5.376 5.376 0 0 0 0-10.75H5.565a21.4 21.4 0 0 0-.704 5.375m36.187-11.21a21 21 0 0 0 2.091-2.233c-3.94-4.911-9.986-8.063-16.77-8.063c-8.494 0-15.8 4.941-19.29 12.09h29.39a6.76 6.76 0 0 0 4.586-1.798m-4.607 20.614H7.057c3.488 7.152 10.79 12.09 19.29 12.09c6.786 0 12.83-3.152 16.77-8.063a20.5 20.5 0 0 0-2.093-2.233a6.77 6.77 0 0 0-4.586-1.798");
}
</style><path class="nf28hbc8t"/><path class="j4hptqbnl"/>`,
		"fallback": "arcticons:elasticsearch-alt",
	});
}

export default Component;
