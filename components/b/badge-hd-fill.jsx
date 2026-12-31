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
		"content": `<style>.tfypr4reu {
  fill: currentColor;
  d: path("M2 7a3 3 0 0 1 3-3h14a3 3 0 0 1 3 3v10a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3Zm5 8v-2h2v2a1 1 0 0 0 2 0V9a1 1 0 0 0-2 0v2H7V9a1 1 0 0 0-2 0v6a1 1 0 0 0 2 0m6 0a1 1 0 0 0 1 1h1a4 4 0 0 0 0-8h-1a1 1 0 0 0-1 1Zm2-1v-4a2 2 0 1 1 0 4");
}
</style><path class="tfypr4reu"/>`,
		"fallback": "coolicons:badge-hd-fill",
	});
}

export default Component;
