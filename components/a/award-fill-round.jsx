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
		"content": `<style>.ge5_uvjkb {
  fill: currentColor;
  d: path("m15.14 15.258l1.176 3.528A1.83 1.83 0 0 1 13.764 21l-1.317-.658a1 1 0 0 0-.894 0L10.236 21a1.83 1.83 0 0 1-2.552-2.214l1.176-3.528A7.003 7.003 0 0 1 12 2a7.002 7.002 0 0 1 3.14 13.258");
}
</style><path class="ge5_uvjkb"/>`,
		"fallback": "coolicons:award-fill-round",
	});
}

export default Component;
