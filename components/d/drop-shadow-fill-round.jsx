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
		"content": `<style>.xws7hsj8j {
  fill: currentColor;
  d: path("M2 7a5 5 0 0 1 5-5h6a5 5 0 0 1 5 5v6a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5Zm20 1v9a5 5 0 0 1-1.464 3.536A5 5 0 0 1 17 22H8a2 2 0 0 1-2-2a.997.997 0 0 1 1-1h6a6 6 0 0 0 6-6V7a1 1 0 0 1 1-1a2 2 0 0 1 2 2");
}
</style><path class="xws7hsj8j"/>`,
		"fallback": "coolicons:drop-shadow-fill-round",
	});
}

export default Component;
