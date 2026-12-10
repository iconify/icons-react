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
		"content": `<style>.k0pdp2blb {
  fill: currentColor;
  d: path("M21 12a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2h-7a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2zm-3.083-8.996A3.25 3.25 0 0 1 21 6.25V11h-1V8H4v9.75A2.25 2.25 0 0 0 6.25 20H11v1H6.25A3.25 3.25 0 0 1 3 17.75V6.25a3.25 3.25 0 0 1 3.083-3.246L6.25 3h11.5zM16 14a.5.5 0 0 0 0 1h3.293l-5.146 5.147a.5.5 0 1 0 .707.707L20 15.707V19a.5.5 0 0 0 1 0v-4.5a.5.5 0 0 0-.5-.5zM6.25 4A2.25 2.25 0 0 0 4 6.25V7h16v-.75A2.25 2.25 0 0 0 17.75 4z");
}
</style><path class="k0pdp2blb"/>`,
		"fallback": "fluent:window-arrow-up-right-24-light",
	});
}

export default Component;
