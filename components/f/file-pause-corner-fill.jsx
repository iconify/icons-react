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
		"content": `<style>.lrn3t7bdt {
  fill: currentColor;
  d: path("M19 12h-3a2.99 2.99 0 0 0-3 3v6a1 1 0 0 1-1 1H7a3 3 0 0 1-3-3V5a3 3 0 0 1 3-3h6c.265 0 .52.105.707.293l6 6A1 1 0 0 1 20 9v2a1 1 0 0 1-1 1m-6-8v2a2 2 0 0 0 2 2h2Zm4 11v6a1 1 0 0 1-2 0v-6a1 1 0 0 1 2 0m4 0v6a1 1 0 0 1-2 0v-6a1 1 0 0 1 2 0");
}
</style><path class="lrn3t7bdt"/>`,
		"fallback": "coolicons:file-pause-corner-fill",
	});
}

export default Component;
