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
		"content": `<style>.nt6xq7znk {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M35.75 8.25a2.5 2.5 0 0 1 5 0m0 0v10.5m-5-10.5v34m-28.5-34a2.5 2.5 0 0 1 2.5-2.5m-2.5 2.5v34m2.5-36.5h28.5m-21.5 28.018l4.5-4.018l14.5 12.5m-24-12h5m0 0v3.518m-5-3.518v7.982m0 0l-4.5 4.018m33.5-23.5h-5");
}
</style><path class="nt6xq7znk"/>`,
		"fallback": "arcticons:homepage",
	});
}

export default Component;
