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
		"content": `<style>.h5u6o7bhz {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M24 12.813c-8.372 0-15.16 1.657-15.16 3.7s6.788 3.7 15.16 3.7zm0-7.4c8.372 0 15.16 1.657 15.16 3.7s-6.788 3.7-15.16 3.7zm0 14.8c8.372 0 15.16 1.657 15.16 3.7s-6.788 3.7-15.16 3.7zm0 7.4c-8.372 0-15.16 1.657-15.16 3.7s6.788 3.7 15.16 3.7zm0 7.4c8.372 0 15.16 1.657 15.16 3.7s-6.788 3.7-15.16 3.7z");
}
</style><path class="h5u6o7bhz"/>`,
		"fallback": "arcticons:hearapy",
	});
}

export default Component;
