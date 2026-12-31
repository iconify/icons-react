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
		"content": `<style>.v3sbw7bhi {
  fill: currentColor;
  d: path("M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-1.464 3.536A5 5 0 0 1 17 22H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5m3.01 3H10a1 1 0 0 0 0 2h.01a1 1 0 0 0 0-2m4 0H14a1 1 0 0 0 0 2h.01a1 1 0 0 0 0-2M8.5 10a1.5 1.5 0 1 0 3.001-.001A1.5 1.5 0 0 0 8.5 10m4 0a1.5 1.5 0 1 0 3.001-.001A1.5 1.5 0 0 0 12.5 10M6 11h.01a1 1 0 0 0 0-2H6a1 1 0 0 0 0 2m12.01-2H18a1 1 0 0 0 0 2h.01a1 1 0 0 0 0-2M8.5 14a1.5 1.5 0 1 0 3.001-.001A1.5 1.5 0 0 0 8.5 14m4 0a1.5 1.5 0 1 0 3.001-.001A1.5 1.5 0 0 0 12.5 14m-6.49-1H6a1 1 0 0 0 0 2h.01a1 1 0 0 0 0-2m12 0H18a1 1 0 0 0 0 2h.01a1 1 0 0 0 0-2m-8 4H10a1 1 0 0 0 0 2h.01a1 1 0 0 0 0-2m4 0H14a1 1 0 0 0 0 2h.01a1 1 0 0 0 0-2");
}
</style><path class="v3sbw7bhi"/>`,
		"fallback": "coolicons:background-blur-fill-round",
	});
}

export default Component;
