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
		"content": `<style>.ngr_yfbtx {
  fill: currentColor;
  d: path("M5 2h8c.265 0 .52.105.707.293l6 6A1 1 0 0 1 20 9v1.077a1 1 0 0 1-1.166.986a4.9 4.9 0 0 0-2.143.105A4.99 4.99 0 0 0 13 15.942c-.012.4.059.799.208 1.17l1.406 3.517A.998.998 0 0 1 13.686 22H5a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1m8 2v4h4Zm2 12a3 3 0 1 1 3 3a1 1 0 0 1 0-2a1.001 1.001 0 0 0 .707-1.707a1 1 0 0 0-1.094-.215A.99.99 0 0 0 17 16a1 1 0 0 1-2 0m3 4h.01a1 1 0 0 1 0 2H18a1 1 0 0 1 0-2");
}
</style><path class="ngr_yfbtx"/>`,
		"fallback": "coolicons:file-help-corner-fill-sharp",
	});
}

export default Component;
