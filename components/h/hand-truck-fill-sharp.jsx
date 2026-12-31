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
		"content": `<style>.bgohqtekc {
  fill: currentColor;
  d: path("M5 2a1 1 0 0 1 .936.649l5.007 13.352a3 3 0 0 1 2.355 1.069l6.714-2.518a1 1 0 1 1 .702 1.873l-6.715 2.518a3 3 0 0 1-5.671 1.421a3 3 0 0 1 .742-3.662L4.307 4H3a1 1 0 0 1 0-2Zm7.404 12.201l-2.808-7.49a1 1 0 0 1 .585-1.288l7.49-2.809a1 1 0 0 1 1.288.585l2.809 7.491a1 1 0 0 1-.585 1.288l-7.491 2.809a1 1 0 0 1-1.288-.586m-1.755 3.863a1 1 0 1 0 .702 1.872a1 1 0 0 0-.702-1.872");
}
</style><path class="bgohqtekc"/>`,
		"fallback": "coolicons:hand-truck-fill-sharp",
	});
}

export default Component;
