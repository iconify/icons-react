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
		"content": `<style>.qbmpchbch {
  fill: currentColor;
  d: path("M13 11v9h3a1 1 0 0 1 0 2H8a1 1 0 0 1 0-2h3v-9H8a2.32 2.32 0 0 1-2.131-3.232l1.692-3.95A3 3 0 0 1 10.319 2h3.362c1.2 0 2.285.715 2.758 1.818l1.692 3.95A2.32 2.32 0 0 1 16 11Z");
}
</style><path class="qbmpchbch"/>`,
		"fallback": "coolicons:floor-lamp-fill-round",
	});
}

export default Component;
