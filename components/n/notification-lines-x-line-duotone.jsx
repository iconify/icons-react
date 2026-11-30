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
		"content": `<style>.ipq1z-bjh {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-width: var(--svg-stroke-width--1-5px, 1.5px);
}

.jpdqneb7h {
  d: path("M7 17.5H13");
}

.p0hhklb3f {
  d: path("M22 10.5V12C22 16.714 22 19.0711 20.5355 20.5355C19.0711 22 16.714 22 12 22C7.28595 22 4.92893 22 3.46447 20.5355C2 19.0711 2 16.714 2 12C2 7.28595 2 4.92893 3.46447 3.46447C4.92893 2 7.28595 2 12 2H13.5");
  opacity: var(--svg-opacity--0-5, 0.5);
}

.r93-g0b4d {
  d: path("M22 2.00002L17 7M17 2L22 6.99998");
}

.ynz9_ybsk {
  d: path("M7 14H16");
}
</style><g class="ipq1z-bjh"><path class="p0hhklb3f"/><path class="ynz9_ybsk"/><path class="jpdqneb7h"/><path class="r93-g0b4d"/></g>`,
		"fallback": "solar:notification-lines-x-line-duotone",
	});
}

export default Component;
