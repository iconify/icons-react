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
		"content": `<style>.s0vt7wb_r {
  fill: currentColor;
  d: path("M5 8V7a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v1Zm14.344 2l2.039 6.797A2.486 2.486 0 0 1 19 20h-3.646a3 3 0 0 1-2.785-1.886L12 16.693l-.569 1.421A3 3 0 0 1 8.646 20H5a2.488 2.488 0 0 1-2.383-3.203L4.656 10Z");
}
</style><path class="s0vt7wb_r"/>`,
		"fallback": "coolicons:shorts-fill-round",
	});
}

export default Component;
