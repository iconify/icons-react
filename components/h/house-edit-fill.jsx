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
		"content": `<style>.iuj1vrbvt {
  fill: currentColor;
  d: path("M3 19v-8.092c0-.866.373-1.689 1.024-2.258l6-5.25a3 3 0 0 1 3.952 0l6 5.25A3 3 0 0 1 21 10.908V19a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3m5-4v2a1 1 0 0 0 1 1h2c.265 0 .52-.105.707-.293L15 14.414a2 2 0 0 0 0-2.828L14.414 11a2 2 0 0 0-2.828 0l-3.293 3.293A1 1 0 0 0 8 15");
}
</style><path class="iuj1vrbvt"/>`,
		"fallback": "coolicons:house-edit-fill",
	});
}

export default Component;
