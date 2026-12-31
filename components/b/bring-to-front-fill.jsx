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
		"content": `<style>.v2bc4gb1i {
  fill: currentColor;
  d: path("M4 9a1 1 0 0 1 0 2a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h5a2 2 0 0 1 2 2a1 1 0 0 1-2 0H4Zm5-2h6a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2m13 8v5a2 2 0 0 1-2 2h-5a2 2 0 0 1-2-2a1 1 0 0 1 2 0h5v-5a1 1 0 0 1 0-2a2 2 0 0 1 2 2");
}
</style><path class="v2bc4gb1i"/>`,
		"fallback": "coolicons:bring-to-front-fill",
	});
}

export default Component;
