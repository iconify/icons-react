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
		"content": `<style>.zv3_rbbqv {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("m33.25 33.25l9.25 9.25v-37h-37l9.25 9.25h18.5zm-18.5 0V19.186l-9.229 9.228L5.5 42.5l14.085-.022l9.228-9.228z");
}
</style><path class="zv3_rbbqv"/>`,
		"fallback": "arcticons:amd",
	});
}

export default Component;
