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
		"content": `<style>.f7jdjeb7e {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M9.86 9.86A19.94 19.94 0 0 0 4 24c0 5.52 2.24 10.52 5.86 14.14l2.82-2.82A15.88 15.88 0 0 1 8 24c0-4.42 1.78-8.44 4.68-11.32zm28.28 0l-2.82 2.82A15.92 15.92 0 0 1 40 24c0 4.44-1.78 8.44-4.68 11.32l2.82 2.82A19.94 19.94 0 0 0 44 24c0-5.52-2.24-10.52-5.86-14.14m-22.62 5.66A11.96 11.96 0 0 0 12 24c0 3.3 1.34 6.3 3.52 8.48l2.82-2.82A8 8 0 0 1 16 24c0-2.22.9-4.22 2.34-5.66zm16.96 0l-2.82 2.82A8 8 0 0 1 32 24c0 2.22-.9 4.22-2.34 5.66l2.82 2.82A11.96 11.96 0 0 0 36 24c0-3.3-1.34-6.3-3.52-8.48M24 20a4 4 0 1 0 0 8a4 4 0 0 0 0-8");
}
</style><path class="f7jdjeb7e"/>`,
		"fallback": "arcticons:beacondb",
	});
}

export default Component;
