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
		"content": `<style>.v-i34reux {
  fill: currentColor;
  d: path("M2 7a5 5 0 0 1 5-5h10a5 5 0 0 1 5 5v10a5 5 0 0 1-1.464 3.536A5 5 0 0 1 17 22H7a5 5 0 0 1-5-5Zm9 2a1 1 0 0 0-2 0v6a1 1 0 0 0 2 0Zm4 0a1 1 0 0 0-2 0v6a1 1 0 0 0 2 0Z");
}
</style><path class="v-i34reux"/>`,
		"fallback": "coolicons:square-pause-fill-round",
	});
}

export default Component;
