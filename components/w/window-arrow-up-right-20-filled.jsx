import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":20,"height":20};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.dnikb7b8h {
  fill: currentColor;
  d: path("M17.5 10a1.5 1.5 0 0 1 1.5 1.5v6a1.5 1.5 0 0 1-1.5 1.5h-6a1.5 1.5 0 0 1-1.5-1.5v-6a1.5 1.5 0 0 1 1.5-1.5zM14 3a3 3 0 0 1 3 3v3h-1V7H4v7a2 2 0 0 0 2 2h3v1H6a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3zm-1 9a.5.5 0 0 0 0 1h2.293l-3.146 3.146a.5.5 0 1 0 .707.707L16 13.708V16a.5.5 0 0 0 1 0v-3.5a.5.5 0 0 0-.5-.5z");
}
</style><path class="dnikb7b8h"/>`,
		"fallback": "fluent:window-arrow-up-right-20-filled",
	});
}

export default Component;
