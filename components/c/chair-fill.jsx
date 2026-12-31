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
		"content": `<style>.oanmluopt {
  fill: currentColor;
  d: path("M17.9 11.95H6.1l.725-7.249A3 3 0 0 1 9.81 2h4.38a3 3 0 0 1 2.985 2.701ZM19.829 14A3 3 0 0 1 18 17.829V21a1 1 0 0 1-2 0v-3H8v3a1 1 0 0 1-2 0v-3.171A3 3 0 0 1 4.171 14Z");
}
</style><path class="oanmluopt"/>`,
		"fallback": "coolicons:chair-fill",
	});
}

export default Component;
