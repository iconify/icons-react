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
		"content": `<style>.qx1ddmq1g {
  fill: currentColor;
  d: path("M15 2c.4 0 .762.238.919.606l3 7A.997.997 0 0 1 18 11h-5v9h3a1 1 0 0 1 0 2H8a1 1 0 0 1 0-2h3v-9H6a1 1 0 0 1-.919-1.394l3-7A1 1 0 0 1 9 2Z");
}
</style><path class="qx1ddmq1g"/>`,
		"fallback": "coolicons:floor-lamp-fill-sharp",
	});
}

export default Component;
