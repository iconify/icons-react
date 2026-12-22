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
		"content": `<style>.ga6lw-qvr {
  fill: currentColor;
  d: path("M13 3v8h2.382a2 2 0 0 1 1.789 1.106l3.276 6.552A1.618 1.618 0 0 1 19 21h-4v-4a1 1 0 0 0-2 0v4h-2v-4a1 1 0 0 0-2 0v4H5a1.616 1.616 0 0 1-1.447-2.342l3.276-6.552A2 2 0 0 1 8.618 11H11V3a1 1 0 0 1 2 0");
}
</style><path class="ga6lw-qvr"/>`,
		"fallback": "coolicons:broom-fill",
	});
}

export default Component;
