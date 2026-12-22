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
		"content": `<style>.qbf2t6bbu {
  fill: currentColor;
  d: path("M6.707 5.707L5.414 7H9a2 2 0 0 1 2 2v4h4a2 2 0 0 1 2 2v4h4a1 1 0 0 1 0 2h-4a2 2 0 0 1-2-2v-4h-4a2 2 0 0 1-2-2V9H5.414l1.293 1.293a.999.999 0 1 1-1.414 1.414l-3-3a1 1 0 0 1 0-1.414l3-3a.999.999 0 1 1 1.414 1.414");
}
</style><path class="qbf2t6bbu"/>`,
		"fallback": "coolicons:rollback-fill",
	});
}

export default Component;
