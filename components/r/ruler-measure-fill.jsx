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
		"content": `<style>.kp6wd3ola {
  fill: currentColor;
  d: path("M4 4v1h16V4a1 1 0 0 1 2 0v4a1 1 0 0 1-2 0V7H4v1a1 1 0 0 1-2 0V4a1 1 0 0 1 2 0m1 7v4a1 1 0 0 0 2 0v-4h2v3a1 1 0 0 0 2 0v-3h2v3a1 1 0 0 0 2 0v-3h2v4a1 1 0 0 0 2 0v-4a3 3 0 0 1 3 3v4a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3v-4a3 3 0 0 1 3-3");
}
</style><path class="kp6wd3ola"/>`,
		"fallback": "coolicons:ruler-measure-fill",
	});
}

export default Component;
