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
		"content": `<style>.du0rlrbwf {
  fill: currentColor;
  d: path("M21 22h-6v-7a3 3 0 1 0-6 0v7H3a1 1 0 0 1 0-2V9a5 5 0 0 1 5-5h8a5 5 0 0 1 5 5v11a1 1 0 0 1 0 2");
}
</style><path class="du0rlrbwf"/>`,
		"fallback": "coolicons:building-arch-fill-round",
	});
}

export default Component;
