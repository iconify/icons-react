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
		"content": `<style>.tx4rfvllm {
  fill: currentColor;
  d: path("M15 15v6a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V10c0-.288.124-.563.341-.753l8-7c.378-.329.94-.329 1.318 0l8 7a1 1 0 0 1-.305 1.688l-2.897 1.096a1 1 0 0 1-.13.04A3.004 3.004 0 0 0 15 15m4 0v3a1 1 0 0 1-2 0v-3a1 1 0 0 1 2 0m-1 5h.01a1 1 0 0 1 0 2H18a1 1 0 0 1 0-2");
}
</style><path class="tx4rfvllm"/>`,
		"fallback": "coolicons:house-warning-corner-fill-sharp",
	});
}

export default Component;
