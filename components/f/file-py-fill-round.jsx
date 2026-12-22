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
		"content": `<style>.pxfc46gkn {
  fill: currentColor;
  d: path("m13.707 2.293l6 6A1 1 0 0 1 20 9v2a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a5 5 0 0 1 5-5h4c.265 0 .52.105.707.293M13 4v3a2 2 0 0 0 2 2h3ZM5 15a1 1 0 0 1 1-1h2a3 3 0 1 1 0 6H7v1a1 1 0 0 1-2 0Zm11 1.197l1.168-1.752a1 1 0 0 1 1.664 1.11L17 18.303V21a1 1 0 0 1-2 0v-2.697l-1.832-2.748a1 1 0 0 1 1.664-1.11ZM7 16v2h1a1 1 0 0 0 0-2Z");
}
</style><path class="pxfc46gkn"/>`,
		"fallback": "coolicons:file-py-fill-round",
	});
}

export default Component;
