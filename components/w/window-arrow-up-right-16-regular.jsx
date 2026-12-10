import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.h1fq-0z-x {
  fill: currentColor;
  d: path("M14.5 7A1.5 1.5 0 0 1 16 8.5v6a1.5 1.5 0 0 1-1.5 1.5h-6A1.5 1.5 0 0 1 7 14.5v-6A1.5 1.5 0 0 1 8.5 7zm-3-5A2.5 2.5 0 0 1 14 4.5V6H3v5.5A1.5 1.5 0 0 0 4.5 13H6v1H4.5A2.5 2.5 0 0 1 2 11.5v-7A2.5 2.5 0 0 1 4.5 2zM10 9a.5.5 0 0 0 0 1h2.293l-3.147 3.146a.5.5 0 0 0 .708.707L13 10.708V13a.5.5 0 0 0 1 0V9.5a.5.5 0 0 0-.5-.5zM4.5 3A1.5 1.5 0 0 0 3 4.5V5h10v-.5A1.5 1.5 0 0 0 11.5 3z");
}
</style><path class="h1fq-0z-x"/>`,
		"fallback": "fluent:window-arrow-up-right-16-regular",
	});
}

export default Component;
