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
		"content": `<style>.lh7jhqcov {
  fill: currentColor;
  d: path("M8 3h8c1.69.001 3.153 1.072 3.894 2.552l1 2.001c.07.139.106.292.106.447v2.127a1 1 0 0 1-2 0V9H5v7a3 3 0 0 0 3 3h2a1 1 0 0 1 0 2H8a5 5 0 0 1-5-5V8c0-.155.036-.308.106-.447l1-2C4.847 4.072 6.31 3.001 8 3m5 18v-3c0-.265.105-.52.293-.707L16.586 14a2 2 0 0 1 2.828 0L21 15.586a2 2 0 0 1 0 2.828l-3.293 3.293A1 1 0 0 1 17 22h-3a1 1 0 0 1-1-1");
}
</style><path class="lh7jhqcov"/>`,
		"fallback": "coolicons:package-edit-corner-fill-round",
	});
}

export default Component;
