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
		"content": `<style>.c1h_pcoiw {
  fill: currentColor;
  d: path("M4.236 3.832A3 3 0 1 1 9.763 6.17a3 3 0 0 1-5.527-2.338M7.586 16l8.707-8.707A1 1 0 0 1 17 7h4a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1h-1.586l-8.707 8.707A1 1 0 0 1 10 22H3a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1ZM8 13a1 1 0 0 1-2 0v-3a1 1 0 0 1 2 0Z");
}
</style><path class="c1h_pcoiw"/>`,
		"fallback": "coolicons:escalator-fill-sharp",
	});
}

export default Component;
