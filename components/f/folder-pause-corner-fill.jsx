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
		"content": `<style>.coi2ndblr {
  fill: currentColor;
  d: path("M20 12h-4a2.99 2.99 0 0 0-3 3v5a1 1 0 0 1-1 1H5a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3h5c.265 0 .52.105.707.293L12.414 5H19a3 3 0 0 1 3 3v3.121a1 1 0 0 1-1.249.969A3 3 0 0 0 20 12m-3 9a1 1 0 0 1-2 0v-6a1 1 0 0 1 2 0Zm4 0a1 1 0 0 1-2 0v-6a1 1 0 0 1 2 0Z");
}
</style><path class="coi2ndblr"/>`,
		"fallback": "coolicons:folder-pause-corner-fill",
	});
}

export default Component;
