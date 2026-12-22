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
		"content": `<style>.oa76tob6x {
  fill: currentColor;
  d: path("m13.707 2.293l6 6A1 1 0 0 1 20 9v2a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a5 5 0 0 1 5-5h4c.265 0 .52.105.707.293M13 4v3a2 2 0 0 0 2 2h3ZM7 16H6v5a1 1 0 0 1-2 0v-5H3a1 1 0 0 1 0-2h4a1 1 0 0 1 0 2m5 .197l1.168-1.752a1 1 0 0 1 1.664 1.11L13.202 18l1.63 2.445a1 1 0 0 1-1.664 1.11L12 19.803l-1.168 1.752a1 1 0 0 1-1.664-1.11L10.798 18l-1.63-2.445a1 1 0 0 1 1.664-1.11ZM21 16h-1v5a1 1 0 0 1-2 0v-5h-1a1 1 0 0 1 0-2h4a1 1 0 0 1 0 2");
}
</style><path class="oa76tob6x"/>`,
		"fallback": "coolicons:file-txt-fill-round",
	});
}

export default Component;
