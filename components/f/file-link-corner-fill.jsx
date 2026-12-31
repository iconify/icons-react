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
		"content": `<style>.x0liqxb0h {
  fill: currentColor;
  d: path("M8.669 22H7a3 3 0 0 1-3-3V5a3 3 0 0 1 3-3h6c.265 0 .52.105.707.293l6 6A1 1 0 0 1 20 9v2.065a1 1 0 0 1-1.14.99a5 5 0 0 0-1.055-.05a3 3 0 0 0-.93.209c-.241.097-.51.097-.75 0A3 3 0 0 0 15 12a5.95 5.95 0 0 0-4.201 1.713a5.975 5.975 0 0 0-1.226 6.859A1 1 0 0 1 8.669 22M13 4v2a2 2 0 0 0 2 2h2Zm2 18a4 4 0 0 1 0-8a1 1 0 0 1 0 2a2 2 0 1 0 0 4a1 1 0 0 1 0 2m3-8a4 4 0 0 1 0 8a1 1 0 0 1 0-2a2 2 0 1 0 0-4a1 1 0 0 1 0-2m-3 3h3a1 1 0 0 1 0 2h-3a1 1 0 0 1 0-2");
}
</style><path class="x0liqxb0h"/>`,
		"fallback": "coolicons:file-link-corner-fill",
	});
}

export default Component;
