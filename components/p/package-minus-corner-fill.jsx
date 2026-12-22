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
		"content": `<style>.hxnqljbcp {
  fill: currentColor;
  d: path("M4.106 5.552C4.649 4.468 5.659 3.001 7 3h10c1.341.001 2.351 1.468 2.894 2.552l1 2v.001c.07.139.106.292.106.447v5a1 1 0 0 1-2 0V9H5v9a1 1 0 0 0 1 1h5.535a1 1 0 0 1 0 2H6a3 3 0 0 1-3-3V8c0-.155.036-.308.106-.447l1-2ZM15 16h6a1 1 0 0 1 0 2h-6a1 1 0 0 1 0-2");
}
</style><path class="hxnqljbcp"/>`,
		"fallback": "coolicons:package-minus-corner-fill",
	});
}

export default Component;
