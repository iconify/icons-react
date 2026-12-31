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
		"content": `<style>.uzz2_xbsj {
  fill: currentColor;
  d: path("M9 4h6V3a1 1 0 0 1 2 0v1h1a3 3 0 0 1 3 3v1H3V7a3 3 0 0 1 3-3h1V3a1 1 0 0 1 2 0Zm-6 6h18v9a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3Zm6.5 3.5a2.5 2.5 0 1 0 5 0a2.5 2.5 0 0 0-5 0M15 20a1 1 0 0 0 1-1c0-.257-.075-.506-.209-.725C15.124 17.188 13.099 17 12 17s-3.124.188-3.791 1.275A1.4 1.4 0 0 0 8 19a1 1 0 0 0 1 1Z");
}
</style><path class="uzz2_xbsj"/>`,
		"fallback": "coolicons:calendar-user-fill",
	});
}

export default Component;
