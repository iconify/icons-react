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
		"content": `<style>.cmv3cbkmf {
  fill: currentColor;
  d: path("M4 4v1h16V4a1 1 0 0 1 2 0v4a1 1 0 0 1-2 0V7H4v1a1 1 0 0 1-2 0V4a1 1 0 0 1 2 0m3 7h2v3a1 1 0 0 0 2 0v-3h2v3a1 1 0 0 0 2 0v-3h2v4a1 1 0 0 0 2 0v-3.874A4.01 4.01 0 0 1 22 15v2a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4v-2a4.006 4.006 0 0 1 3-3.874V15a1 1 0 0 0 2 0Z");
}
</style><path class="cmv3cbkmf"/>`,
		"fallback": "coolicons:ruler-measure-fill-round",
	});
}

export default Component;
