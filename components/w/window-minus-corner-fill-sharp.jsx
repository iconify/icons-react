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
		"content": `<style>.r3q0pbcmc {
  fill: currentColor;
  d: path("M2 20V4a1 1 0 0 1 1-1h18a1 1 0 0 1 1 1v9a1 1 0 0 1-2 0V9H4v10h7.535a1 1 0 0 1 0 2H3a1 1 0 0 1-1-1m13-4h6a1 1 0 0 1 0 2h-6a1 1 0 0 1 0-2");
}
</style><path class="r3q0pbcmc"/>`,
		"fallback": "coolicons:window-minus-corner-fill-sharp",
	});
}

export default Component;
