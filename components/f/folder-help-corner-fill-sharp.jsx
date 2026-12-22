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
		"content": `<style>.wsvwcrb_q {
  fill: currentColor;
  d: path("M3 3h7c.265 0 .52.105.707.293L12.414 5H21a1 1 0 0 1 1 1v4.797a1 1 0 0 1-1.5.866a4.9 4.9 0 0 0-2.003-.644a5 5 0 0 0-5.107 3.031a4.8 4.8 0 0 0-.39 1.884c0 .424.048.782.208 1.178l1.007 2.517A1 1 0 0 1 13.286 21H3a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1m12 13a3 3 0 1 1 3 3a1 1 0 0 1 0-2a1.001 1.001 0 0 0 .707-1.707a1 1 0 0 0-1.094-.215A.99.99 0 0 0 17 16a1 1 0 0 1-2 0m3 4h.01a1 1 0 0 1 0 2H18a1 1 0 0 1 0-2");
}
</style><path class="wsvwcrb_q"/>`,
		"fallback": "coolicons:folder-help-corner-fill-sharp",
	});
}

export default Component;
