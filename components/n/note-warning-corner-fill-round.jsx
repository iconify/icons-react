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
		"content": `<style>.yqgkrjb5g {
  fill: currentColor;
  d: path("M15 14.99V20a1 1 0 0 1-1 1H8a5 5 0 0 1-5-5V8a5 5 0 0 1 5-5h8a5 5 0 0 1 5 5v3.529a1.002 1.002 0 0 1-1.5.866A3 3 0 0 0 18 12a2.993 2.993 0 0 0-3 2.99m4 .01v3a1 1 0 0 1-2 0v-3a1 1 0 0 1 2 0m-1 5h.01a1 1 0 0 1 0 2H18a1 1 0 0 1 0-2");
}
</style><path class="yqgkrjb5g"/>`,
		"fallback": "coolicons:note-warning-corner-fill-round",
	});
}

export default Component;
