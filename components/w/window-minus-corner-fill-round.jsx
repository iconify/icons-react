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
		"content": `<style>.xkv4hrb8a {
  fill: currentColor;
  d: path("M2 16V8a5 5 0 0 1 5-5h10a5 5 0 0 1 5 5v5a1 1 0 0 1-2 0V9H4v7a3 3 0 0 0 3 3h4.535a1 1 0 0 1 0 2H7a5 5 0 0 1-5-5m13 0h6a1 1 0 0 1 0 2h-6a1 1 0 0 1 0-2");
}
</style><path class="xkv4hrb8a"/>`,
		"fallback": "coolicons:window-minus-corner-fill-round",
	});
}

export default Component;
