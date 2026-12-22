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
		"content": `<style>.r5jlset1p {
  fill: currentColor;
  d: path("M5.414 6L3.706 4.292A3 3 0 0 1 5 4h14a3 3 0 0 1 1.294.292l-5.001 5.001c-.322.321-.817.707-1.293.707h-4c-.476 0-.971-.386-1.293-.707Zm-3.122-.294l5.001 5.001C8.009 11.423 8.959 11.999 10 12h4q.184 0 .367-.024l.805-.804a4 4 0 0 1 2.191-1.121l4.345-4.345A3 3 0 0 1 22 7v4.336a1.002 1.002 0 0 1-1.707.707l-.168-.168a3.006 3.006 0 0 0-4.25 0l-4 4A3 3 0 0 0 11 18v1a1 1 0 0 1-1 1H5a3 3 0 0 1-3-3V7a3 3 0 0 1 .292-1.294M13 21v-3c0-.265.105-.52.293-.707L16.586 14a2 2 0 0 1 2.828 0L21 15.586a2 2 0 0 1 0 2.828l-3.293 3.293A1 1 0 0 1 17 22h-3a1 1 0 0 1-1-1");
}
</style><path class="r5jlset1p"/>`,
		"fallback": "coolicons:mail-edit-corner-fill",
	});
}

export default Component;
