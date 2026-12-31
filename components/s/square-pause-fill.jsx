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
		"content": `<style>.uvvoo314q {
  fill: currentColor;
  d: path("M2 5a3 3 0 0 1 3-3h14a3 3 0 0 1 3 3v14a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3Zm9 4a1 1 0 0 0-2 0v6a1 1 0 0 0 2 0Zm4 0a1 1 0 0 0-2 0v6a1 1 0 0 0 2 0Z");
}
</style><path class="uvvoo314q"/>`,
		"fallback": "coolicons:square-pause-fill",
	});
}

export default Component;
