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
		"content": `<style>.c4yry1b5n {
  fill: currentColor;
  d: path("M11 8H3V6a3 3 0 0 1 3-3h5Zm2 0V3h5a3 3 0 0 1 3 3v2Zm7 6H3v-4h18v3a1 1 0 0 1-1 1M3 16h8.222q.001.02.02.024a.95.95 0 0 1 .734.734q.005.019.024.02V20a1 1 0 0 1-1 1H6a3 3 0 0 1-3-3Zm18 0a1 1 0 0 1 0 2h-6a1 1 0 0 1 0-2Z");
}
</style><path class="c4yry1b5n"/>`,
		"fallback": "coolicons:table-minus-corner-fill",
	});
}

export default Component;
