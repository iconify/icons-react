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
		"content": `<style>.hr074bbpr {
  fill: currentColor;
  d: path("m13.707 2.293l6 6A1 1 0 0 1 20 9v2a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V5a3 3 0 0 1 3-3h6c.265 0 .52.105.707.293M13 4v3a2 2 0 0 0 2 2h3ZM8 16a1.01 1.01 0 0 0-1 1v2c0 .548.452.994 1 1h1v-1a1 1 0 0 1 0-2h1a1 1 0 0 1 1 1v3a1 1 0 0 1-1 1H8a3.01 3.01 0 0 1-3-3v-2a3.01 3.01 0 0 1 3-3h2a1 1 0 0 1 0 2Zm11 1v2a3 3 0 1 1-6 0v-2a3 3 0 1 1 6 0m-2 2v-2a1 1 0 0 0-2 0v2a1 1 0 0 0 2 0");
}
</style><path class="hr074bbpr"/>`,
		"fallback": "coolicons:file-go-fill",
	});
}

export default Component;
