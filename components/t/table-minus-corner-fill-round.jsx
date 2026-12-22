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
		"content": `<style>.bwz2oabre {
  fill: currentColor;
  d: path("M11 8H3a5 5 0 0 1 5-5h3Zm2 0V3h3a5 5 0 0 1 5 5Zm7 6H3v-4h18v3a1 1 0 0 1-1 1M3 16h8.222q.001.02.02.024a.95.95 0 0 1 .734.734q.005.019.024.02V20a1 1 0 0 1-1 1H8a5 5 0 0 1-5-5m12 0h6a1 1 0 0 1 0 2h-6a1 1 0 0 1 0-2");
}
</style><path class="bwz2oabre"/>`,
		"fallback": "coolicons:table-minus-corner-fill-round",
	});
}

export default Component;
