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
		"content": `<style>.i61ebfduk {
  fill: currentColor;
  d: path("M5 2h8c.265 0 .52.105.707.293l6 6A1 1 0 0 1 20 9v2a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1m8 2v5h5ZM7 16H6v5a1 1 0 0 1-2 0v-5H3a1 1 0 0 1 0-2h4a1 1 0 0 1 0 2m5 .197l1.168-1.752a1 1 0 0 1 1.664 1.11L13.202 18l1.63 2.445a1 1 0 0 1-1.664 1.11L12 19.803l-1.168 1.752a1 1 0 0 1-1.664-1.11L10.798 18l-1.63-2.445a1 1 0 0 1 1.664-1.11ZM21 16h-1v5a1 1 0 0 1-2 0v-5h-1a1 1 0 0 1 0-2h4a1 1 0 0 1 0 2");
}
</style><path class="i61ebfduk"/>`,
		"fallback": "coolicons:file-txt-fill-sharp",
	});
}

export default Component;
