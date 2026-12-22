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
		"content": `<style>.kkdvdqbql {
  fill: currentColor;
  d: path("M4.106 5.552C4.847 4.072 6.31 3.001 8 3h8c1.69.001 3.153 1.072 3.894 2.552l1 2.001c.07.139.106.292.106.447v3.126a1 1 0 0 1-2 0V9H5v7a3 3 0 0 0 3 3h6a1 1 0 0 1 0 2H8a5 5 0 0 1-5-5V8c0-.155.036-.308.106-.447ZM19 15v3a1 1 0 0 1-2 0v-3a1 1 0 0 1 2 0m-1 5h.01a1 1 0 0 1 0 2H18a1 1 0 0 1 0-2");
}
</style><path class="kkdvdqbql"/>`,
		"fallback": "coolicons:package-warning-corner-fill-round",
	});
}

export default Component;
