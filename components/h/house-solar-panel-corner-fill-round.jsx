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
		"content": `<style>.d6o4x7tdq {
  fill: currentColor;
  d: path("M18.837 10H14a3 3 0 0 0-2.982 2.627l-1 8A3 3 0 0 0 10 21a1 1 0 0 1-1 1H8a5 5 0 0 1-5-5v-5.185c0-1.442.622-2.813 1.708-3.763l3.999-3.5a5 5 0 0 1 6.586.001l4 3.499c.309.27.559.538.543.984a1 1 0 0 1-.999.964M21 22h-8a1 1 0 0 1-.992-1.124l1-8A1 1 0 0 1 14 12h6a1 1 0 0 1 .992.876l1 8A.997.997 0 0 1 21 22m-6.117-8l-.25 2H16v-2ZM18 16h1.367l-.25-2H18Zm-3.617 2l-.25 2H16v-2Zm5.234 0H18v2h1.867Z");
}
</style><path class="d6o4x7tdq"/>`,
		"fallback": "coolicons:house-solar-panel-corner-fill-round",
	});
}

export default Component;
