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
		"content": `<style>.g1ozs4bus {
  fill: currentColor;
  d: path("M15.854 4.072A5.01 5.01 0 0 1 20 9v1a1 1 0 0 1-2 0V9a3.006 3.006 0 0 0-2.21-2.895A3 3 0 0 1 13 8h-2a3 3 0 0 1-2.79-1.895A3.006 3.006 0 0 0 6 9v8a3 3 0 0 0 3 3h1a1 1 0 0 1 0 2H9a5 5 0 0 1-5-5V9a5.006 5.006 0 0 1 4.146-4.928A3 3 0 0 1 11 2h2c1.299 0 2.451.837 2.854 2.072M13 21v-3c0-.265.105-.52.293-.707L16.586 14a2 2 0 0 1 2.828 0L21 15.586a2 2 0 0 1 0 2.828l-3.293 3.293A1 1 0 0 1 17 22h-3a1 1 0 0 1-1-1");
}
</style><path class="g1ozs4bus"/>`,
		"fallback": "coolicons:clipboard-edit-corner-fill-round",
	});
}

export default Component;
