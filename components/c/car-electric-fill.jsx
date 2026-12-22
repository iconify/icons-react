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
		"content": `<style>.o-567pb8u {
  fill: currentColor;
  d: path("M9 20a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-1.171A3 3 0 0 1 3 16v-5.528a3 3 0 0 1 .317-1.342l2.236-4.472A3 3 0 0 1 8.236 3h7.528a3 3 0 0 1 2.683 1.658l2.236 4.472c.21.417.318.876.317 1.342V16c0 1.27-.803 2.405-2 2.829V20a1 1 0 0 1-1 1h-2a1 1 0 0 1-1-1v-1H9Zm3.414-10l1.293-1.293a.999.999 0 1 0-1.414-1.414l-3 3A1 1 0 0 0 10 12h1.586l-1.293 1.293a.999.999 0 1 0 1.414 1.414l3-3A1 1 0 0 0 14 10Z");
}
</style><path class="o-567pb8u"/>`,
		"fallback": "coolicons:car-electric-fill",
	});
}

export default Component;
