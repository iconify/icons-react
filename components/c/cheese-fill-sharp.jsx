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
		"content": `<style>.eur8h_p0r {
  fill: currentColor;
  d: path("M21.93 9H2.764l11.789-5.894A1 1 0 0 1 15 3a7.006 7.006 0 0 1 6.93 6m-10.874 2c.626 5.328 6.262 5.328 6.888 0H22v9a1 1 0 0 1-1 1h-9a1 1 0 0 1-1-1a2 2 0 1 0-4 0a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1v-9Z");
}
</style><path class="eur8h_p0r"/>`,
		"fallback": "coolicons:cheese-fill-sharp",
	});
}

export default Component;
