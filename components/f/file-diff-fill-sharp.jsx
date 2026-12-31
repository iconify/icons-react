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
		"content": `<style>.wur224bvj {
  fill: currentColor;
  d: path("M5 2h8c.265 0 .52.105.707.293l6 6A1 1 0 0 1 20 9v2a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1m8 2v5h5ZM8 17h2a1 1 0 0 1 0 2H8v2a1 1 0 0 1-2 0v-2H4a1 1 0 0 1 0-2h2v-2a1 1 0 0 1 2 0Zm12 0a1 1 0 0 1 0 2h-6a1 1 0 0 1 0-2Z");
}
</style><path class="wur224bvj"/>`,
		"fallback": "coolicons:file-diff-fill-sharp",
	});
}

export default Component;
