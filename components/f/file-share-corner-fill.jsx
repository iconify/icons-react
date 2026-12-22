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
		"content": `<style>.eq3wcmbzf {
  fill: currentColor;
  d: path("M19.707 8.293A1 1 0 0 1 20 9v2a1 1 0 0 1-1 1h-2a3 3 0 0 0-2.656 4.407a1 1 0 0 1-.176 1.175l-1.293 1.293A3 3 0 0 0 12 20.992V21a1 1 0 0 1-1 1H7a3 3 0 0 1-3-3V5a3 3 0 0 1 3-3h6c.265 0 .52.105.707.293ZM13 4v2a2 2 0 0 0 2 2h2Zm9 15a1 1 0 0 1-2 0v-1.586l-4.293 4.293a.999.999 0 1 1-1.414-1.414L18.586 16H17a1 1 0 0 1 0-2h4a.997.997 0 0 1 1 1Z");
}
</style><path class="eq3wcmbzf"/>`,
		"fallback": "coolicons:file-share-corner-fill",
	});
}

export default Component;
