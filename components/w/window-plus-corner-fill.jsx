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
		"content": `<style>.debct9beo {
  fill: currentColor;
  d: path("M2 18V6a3 3 0 0 1 3-3h14a3 3 0 0 1 3 3v5.535a1 1 0 0 1-2 0V9H4v9a1 1 0 0 0 1 1h6.127a1 1 0 0 1 0 2H5a3 3 0 0 1-3-3m17-3v2h2a1 1 0 0 1 0 2h-2v2a1 1 0 0 1-2 0v-2h-2a1 1 0 0 1 0-2h2v-2a1 1 0 0 1 2 0");
}
</style><path class="debct9beo"/>`,
		"fallback": "coolicons:window-plus-corner-fill",
	});
}

export default Component;
