import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":48,"height":48};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.o3pxwrbml {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M31.61 11.772c1.136 1.008.416 3.248.119 3.545l-2.675-2.18l-.529 3.204l-2.213-1.19l-3.6 2.28l-1.189-4.79l-1.915 4.162l-4.79-.033c-.924 0-1.903-1.76-.946-2.718m2.506 14.528c2.37.925 7.57 1.401 11.23 1.57");
}

.qtnb4ebrb {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M20.73 7.027L7.124 20.965c-5.152 5.152 3.336 4.723 6.408 6.671c1.42.925-4.558 2.114-3.336 3.336c1.189 1.222 7.167 2.345 8.356 3.534c1.189 1.222-2.411 2.51-1.222 3.732c1.156 1.222 3.93.066 4.426 2.84c.363 2.048 5.086 1.024 7.2-.726c1.32-1.123-2.28-1.123-1.09-2.345c2.972-3.006 5.614-1.354 6.704-4.129c.595-1.486-4.491-2.543-3.137-3.5c3.237-2.28 15.127-3.436 9.644-8.918L26.973 7.027c-1.75-1.652-4.624-1.652-6.242 0Zm15.623 26.851c0 .694 5.383 1.09 5.086-.165c-.43-2.114-4.492-1.948-5.086.165m-22.955 3.666c1.222 1.057 3.072-.23 3.667-1.717c-1.19-1.552-5.582.1-3.667 1.718m22.294-2.212c-1.519 1.387.265 2.84 1.75 1.882c.397-.264-.032-1.552-1.75-1.882");
}
</style><path class="qtnb4ebrb"/><path class="o3pxwrbml"/>`,
		"fallback": "arcticons:inkscape",
	});
}

export default Component;
