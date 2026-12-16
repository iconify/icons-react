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
		"content": `<style>.up9cs6blt {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M14.773 29.135c3.984 0 7.209 3.213 7.209 7.187c0 3.964-3.225 7.178-7.209 7.178s-7.208-3.214-7.208-7.178c0-3.974 3.224-7.188 7.208-7.188m17.21 7.692l-11.675-8.349c-2.752-1.9-.596-6.428 2.054-6.078l13.164-16.8c2.793-2.864 6.335.473 4.312 3.143l-12.455 15.73l9.662 6.87c3.296 2.865-.246 8.585-5.062 5.484");
}
</style><path class="up9cs6blt"/>`,
		"fallback": "arcticons:chogan",
	});
}

export default Component;
