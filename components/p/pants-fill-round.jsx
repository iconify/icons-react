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
		"content": `<style>.t0r-mjukj {
  fill: currentColor;
  d: path("M5 6V5a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v1Zm14.153 2l1.554 10.879A2.736 2.736 0 0 1 18 22h-2.396a3 3 0 0 1-2.928-2.349L12 16.61l-.676 3.041A3 3 0 0 1 8.396 22H6a2.735 2.735 0 0 1-2.707-3.121L4.847 8Z");
}
</style><path class="t0r-mjukj"/>`,
		"fallback": "coolicons:pants-fill-round",
	});
}

export default Component;
