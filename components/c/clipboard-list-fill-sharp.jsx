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
		"content": `<style>.dnbutqben {
  fill: currentColor;
  d: path("M15 2a1 1 0 0 1 1 1v1h3a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h3V3a1 1 0 0 1 1-1Zm-1 4V4h-4v2Zm-5 5a1 1 0 0 0 0 2h.01a1 1 0 0 0 0-2Zm3 0a1 1 0 0 0 0 2h3a1 1 0 0 0 0-2Zm-2.99 4H9a1 1 0 0 0 0 2h.01a1 1 0 0 0 0-2M15 15h-3a1 1 0 0 0 0 2h3a1 1 0 0 0 0-2");
}
</style><path class="dnbutqben"/>`,
		"fallback": "coolicons:clipboard-list-fill-sharp",
	});
}

export default Component;
