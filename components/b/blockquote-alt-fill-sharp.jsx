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
		"content": `<style>.aeqcbjp6i {
  fill: currentColor;
  d: path("M2 7a3 3 0 0 1 3-3a1 1 0 0 1 0 2a.997.997 0 0 0-1 1v1h1a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1Zm6 0a3 3 0 0 1 3-3a1 1 0 0 1 0 2a.997.997 0 0 0-1 1v1h1a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1Zm7-1h6a1 1 0 0 1 0 2h-6a1 1 0 0 1 0-2m0 4h6a1 1 0 0 1 0 2h-6a1 1 0 0 1 0-2m6 4a1 1 0 0 1 0 2H3a1 1 0 0 1 0-2Zm0 4a1 1 0 0 1 0 2H3a1 1 0 0 1 0-2Z");
}
</style><path class="aeqcbjp6i"/>`,
		"fallback": "coolicons:blockquote-alt-fill-sharp",
	});
}

export default Component;
