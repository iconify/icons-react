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
		"content": `<style>.u9m3vj_2w {
  fill: currentColor;
  d: path("M14 2a2 2 0 0 1 2 2h1a3 3 0 0 1 3 3v6a1 1 0 0 1-2 0V7a1 1 0 0 0-1-1h-1a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2H7a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1h5.355a1 1 0 0 1 0 2H7a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3h1a2 2 0 0 1 2-2Zm7 14a1 1 0 0 1 0 2h-6a1 1 0 0 1 0-2Z");
}
</style><path class="u9m3vj_2w"/>`,
		"fallback": "coolicons:clipboard-minus-corner-fill",
	});
}

export default Component;
