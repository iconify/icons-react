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
		"content": `<style>.r0gm6kbug {
  fill: currentColor;
  d: path("M5 2h8c.265 0 .52.105.707.293l6 6A1 1 0 0 1 20 9v2a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1m8 2v5h5ZM8 19a3 3 0 1 1-6 0a1 1 0 0 1 2 0c0 .406.246.772.622.926a.985.985 0 0 0 1.083-.221A1 1 0 0 0 6 19v-4a1 1 0 0 1 2 0Zm1 2v-6a1 1 0 0 1 1-1h2a3 3 0 1 1 0 6h-1v1a1 1 0 0 1-2 0m9-4v2c0 .548.452.994 1 1h1v-1a1 1 0 0 1 0-2h1a1 1 0 0 1 1 1v3a1 1 0 0 1-1 1h-2a3.01 3.01 0 0 1-3-3v-2a3.01 3.01 0 0 1 3-3h2a1 1 0 0 1 0 2h-2a1.01 1.01 0 0 0-1 1m-7-1v2h1a1 1 0 0 0 0-2Z");
}
</style><path class="r0gm6kbug"/>`,
		"fallback": "coolicons:file-jpg-fill-sharp",
	});
}

export default Component;
