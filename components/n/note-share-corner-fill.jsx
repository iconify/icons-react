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
		"content": `<style>.ly7151bar {
  fill: currentColor;
  d: path("M21 11a1 1 0 0 1-1 1h-3a3 3 0 0 0-2.656 4.407a1 1 0 0 1-.176 1.175l-1.293 1.293a2.96 2.96 0 0 0-.785 1.375a1 1 0 0 1-.968.75H6a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3Zm1 8a1 1 0 0 1-2 0v-1.586l-4.293 4.293a.999.999 0 1 1-1.414-1.414L18.586 16H17a1 1 0 0 1 0-2h4a.997.997 0 0 1 1 1Z");
}
</style><path class="ly7151bar"/>`,
		"fallback": "coolicons:note-share-corner-fill",
	});
}

export default Component;
