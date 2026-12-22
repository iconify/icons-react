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
		"content": `<style>.p_rzchbol {
  fill: currentColor;
  d: path("M11 8H3V6a3 3 0 0 1 3-3h5Zm10-2v8h-8V3h5a3 3 0 0 1 3 3m-10 4v11H6a3 3 0 0 1-3-3v-8Zm2 11v-5h8v2a3 3 0 0 1-3 3Z");
}
</style><path class="p_rzchbol"/>`,
		"fallback": "coolicons:layout-board-fill",
	});
}

export default Component;
