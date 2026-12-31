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
		"content": `<style>.pv_oakugp {
  fill: currentColor;
  d: path("M5.9 5h1a1 1 0 0 1 0 2h-1a1 1 0 0 1 0-2m11.2 0h1a1 1 0 0 1 0 2h-1a1 1 0 0 1 0-2M5.9 8h3.8a1 1 0 0 1 0 2H5.9a1 1 0 0 1 0-2m8.4 0h3.8a1 1 0 0 1 0 2h-3.8a1 1 0 0 1 0-2m-8.4 3h12.2a1 1 0 0 1 0 2H5.9a1 1 0 0 1 0-2m0 3h1a1 1 0 0 1 0 2h-1a1 1 0 0 1 0-2m5.6 0h1a1 1 0 0 1 0 2h-1a1 1 0 0 1 0-2m5.6 0h1a1 1 0 0 1 0 2h-1a1 1 0 0 1 0-2m-14 3h6.6a1 1 0 0 1 0 2H3.1a1 1 0 0 1 0-2m11.2 0h6.6a1 1 0 0 1 0 2h-6.6a1 1 0 0 1 0-2");
}
</style><path class="pv_oakugp"/>`,
		"fallback": "coolicons:mistral-fill-sharp",
	});
}

export default Component;
