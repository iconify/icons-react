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
		"content": `<style>.lduqzhb7x {
  fill: currentColor;
  d: path("M15 2a1 1 0 0 1 1 1v2a1 1 0 0 1-2 0V4h-1v2h1a1 1 0 0 1 1 1v1h2a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1h2V7a1 1 0 0 1 1-1h1V4H9a1 1 0 0 1 0-2Z");
}
</style><path class="lduqzhb7x"/>`,
		"fallback": "coolicons:soap-dispenser-fill-sharp",
	});
}

export default Component;
