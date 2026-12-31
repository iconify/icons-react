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
		"content": `<style>.nds2bwbvh {
  fill: currentColor;
  d: path("M22 7H2V4a1 1 0 0 1 1-1h18a1 1 0 0 1 1 1Zm0 2v11a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V9Zm-7 5H9a1 1 0 0 0 0 2h6a1 1 0 0 0 0-2");
}
</style><path class="nds2bwbvh"/>`,
		"fallback": "coolicons:window-minus-fill-sharp",
	});
}

export default Component;
