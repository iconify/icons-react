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
		"content": `<style>.o2v88qbbt {
  fill: currentColor;
  d: path("M4 7a5 5 0 1 1 10.001.001A5 5 0 0 1 4 7m8 13.992V21a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1a6.97 6.97 0 0 1 1.219-3.947a7 7 0 0 1 10.923-.802a1 1 0 0 1-.028 1.385l-1.239 1.239A3 3 0 0 0 12 20.992M22 19a1 1 0 0 1-2 0v-1.586l-4.293 4.293a.999.999 0 1 1-1.414-1.414L18.586 16H17a1 1 0 0 1 0-2h4a.997.997 0 0 1 1 1Z");
}
</style><path class="o2v88qbbt"/>`,
		"fallback": "coolicons:user-share-corner-fill-sharp",
	});
}

export default Component;
