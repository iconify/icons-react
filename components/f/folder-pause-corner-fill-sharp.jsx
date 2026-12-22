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
		"content": `<style>.e_gt2jbkn {
  fill: currentColor;
  d: path("M20 12h-4a2.99 2.99 0 0 0-3 3v5a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h7c.265 0 .52.105.707.293L12.414 5H21a1 1 0 0 1 1 1v5.121a1 1 0 0 1-1.249.969A3 3 0 0 0 20 12m-3 3v6a1 1 0 0 1-2 0v-6a1 1 0 0 1 2 0m4 0v6a1 1 0 0 1-2 0v-6a1 1 0 0 1 2 0");
}
</style><path class="e_gt2jbkn"/>`,
		"fallback": "coolicons:folder-pause-corner-fill-sharp",
	});
}

export default Component;
