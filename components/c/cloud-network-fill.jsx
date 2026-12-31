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
		"content": `<style>.j12deobpq {
  fill: currentColor;
  d: path("M7.967 4.733A4.7 4.7 0 0 1 9.88 2.662a4.84 4.84 0 0 1 3.102-.568c2.138.322 3.657 1.935 3.959 4.057A3 3 0 0 1 16 12h-3v2h4a3 3 0 0 1 3 3v1.267a2.001 2.001 0 1 1-2 0V17a1 1 0 0 0-1-1h-4v2.267a2.001 2.001 0 1 1-2 0V16H7a.997.997 0 0 0-1 1v1.267a2.001 2.001 0 1 1-2 0V17a3 3 0 0 1 3-3h4v-2H8.667a3.668 3.668 0 0 1-.7-7.267");
}
</style><path class="j12deobpq"/>`,
		"fallback": "coolicons:cloud-network-fill",
	});
}

export default Component;
