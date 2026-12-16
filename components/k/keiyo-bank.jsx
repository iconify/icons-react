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
		"content": `<style>.q3x5kocvt {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M37.953 4.5L27.566 19.334m-2.441 3.487l-5.985 8.546a5 5 0 1 1-8.191-5.735l9.293-13.272L35.044 33.5m-9.638 10.001v-7.5l4.97 7.5v-7.5M14.812 39.75a1.875 1.875 0 1 1 0 3.75h-3.094V36h3.094a1.875 1.875 0 1 1 0 3.75m0 0h-3.091m10.987 1.266h-3.323m-.823 2.485l2.485-7.5l2.484 7.5m8.72-7.489v7.501m0-2.612l4.032-4.863m0 7.475l-3.085-3.75");
}
</style><path class="q3x5kocvt"/>`,
		"fallback": "arcticons:keiyo-bank",
	});
}

export default Component;
