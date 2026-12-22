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
		"content": `<style>.diu8t2p1w {
  fill: currentColor;
  d: path("M7 3h10c1.341.001 2.351 1.468 2.894 2.552l1 2v.001c.07.139.106.292.106.447v2.127a1 1 0 0 1-2 0V9H5v9a1 1 0 0 0 1 1h4a1 1 0 0 1 0 2H6a3 3 0 0 1-3-3V8c0-.155.036-.308.106-.447l1-2v-.001C4.649 4.468 5.659 3.001 7 3m6 18v-3c0-.265.105-.52.293-.707L16.586 14a2 2 0 0 1 2.828 0L21 15.586a2 2 0 0 1 0 2.828l-3.293 3.293A1 1 0 0 1 17 22h-3a1 1 0 0 1-1-1");
}
</style><path class="diu8t2p1w"/>`,
		"fallback": "coolicons:package-edit-corner-fill",
	});
}

export default Component;
