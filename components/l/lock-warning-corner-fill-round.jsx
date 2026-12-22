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
		"content": `<style>.j82ltnbeh {
  fill: currentColor;
  d: path("M7 8.099V7a5 5 0 0 1 10 0v1.101a5 5 0 0 1 1.71.696a4.97 4.97 0 0 1 1.845 2.14a1 1 0 0 1-1.324 1.321A3 3 0 0 0 18 12a2.993 2.993 0 0 0-3 2.99V21a1 1 0 0 1-1 1H8a5 5 0 0 1-5-5v-4a5.01 5.01 0 0 1 4-4.901M15 8V7a3 3 0 1 0-6 0v1Zm4 7v3a1 1 0 0 1-2 0v-3a1 1 0 0 1 2 0m-1 5h.01a1 1 0 0 1 0 2H18a1 1 0 0 1 0-2");
}
</style><path class="j82ltnbeh"/>`,
		"fallback": "coolicons:lock-warning-corner-fill-round",
	});
}

export default Component;
