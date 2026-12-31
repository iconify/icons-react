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
		"content": `<style>.oqiprsbks {
  fill: currentColor;
  d: path("M12 16v1a6.95 6.95 0 0 0 .916 3.504A1 1 0 0 1 12.048 22H4a1 1 0 0 1-1-1V10c0-.288.124-.563.341-.753l8-7c.378-.329.94-.329 1.318 0l8 7a1 1 0 0 1-.306 1.688l-2.909 1.099a1 1 0 0 1-.124.038a3 3 0 0 0-.987.428a5 5 0 0 1-.391.237c-.291.149-.612.263-.942.263a2.99 2.99 0 0 0-3 3m10 0v1c-.001 2.409-1.487 4.011-3.606 4.919a1 1 0 0 1-.788 0C15.487 21.011 14.001 19.409 14 17v-1a1 1 0 0 1 1-1c.883 0 1.72-.349 2.445-.832a1 1 0 0 1 1.11 0c.725.483 1.562.832 2.445.832a1 1 0 0 1 1 1");
}
</style><path class="oqiprsbks"/>`,
		"fallback": "coolicons:house-shield-corner-fill-sharp",
	});
}

export default Component;
