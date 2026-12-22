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
		"content": `<style>.xk-xpdbgg {
  fill: currentColor;
  d: path("M12 5a2 2 0 1 1 3.999-.001A2 2 0 0 1 12 5m0 4v.586L14.414 12H16v-2a1 1 0 0 1 2 0v11a1 1 0 0 1-2 0v-7h-2a1 1 0 0 1-.707-.293L12 12.414v1.283l1.832 2.748A1 1 0 0 1 14 17v4a1 1 0 0 1-2 0v-3.697l-.808-1.212l-2.273 5.303a.999.999 0 1 1-1.838-.788L9.483 15H9a3 3 0 0 1-3-3v-1a3 3 0 0 1 3-3h2a1 1 0 0 1 1 1");
}
</style><path class="xk-xpdbgg"/>`,
		"fallback": "coolicons:hiking-fill-round",
	});
}

export default Component;
