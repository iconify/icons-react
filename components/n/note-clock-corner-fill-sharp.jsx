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
		"content": `<style>.fz1h_7b3a {
  fill: currentColor;
  d: path("M20 3a1 1 0 0 1 1 1v6.247a1 1 0 0 1-1.25.968a7 7 0 0 0-3.594.027a7.01 7.01 0 0 0-4.941 8.508a.997.997 0 0 1-.968 1.25H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Zm-7 15a5 5 0 1 1 10.001.001A5 5 0 0 1 13 18m2 0a3 3 0 1 0 6 0a3 3 0 0 0-6 0m4-1a1 1 0 0 1 0 2h-1a1 1 0 0 1-1-1v-1a1 1 0 0 1 2 0");
}
</style><path class="fz1h_7b3a"/>`,
		"fallback": "coolicons:note-clock-corner-fill-sharp",
	});
}

export default Component;
