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
		"content": `<style>.h74l2jjui {
  fill: currentColor;
  d: path("M7 8.099V7a5 5 0 0 1 10 0v2q0 .194-.072.374l-.902 2.238a1 1 0 0 1-.221.333l-3.93 3.93A3 3 0 0 0 11 18v3a1 1 0 0 1-1 1H8a5 5 0 0 1-5-5v-4a5.01 5.01 0 0 1 4-4.901M15 7a3 3 0 1 0-6 0v1h6Zm-2 14v-3c0-.265.105-.52.293-.707L16.586 14a2 2 0 0 1 2.828 0L21 15.586a2 2 0 0 1 0 2.828l-3.293 3.293A1 1 0 0 1 17 22h-3a1 1 0 0 1-1-1");
}
</style><path class="h74l2jjui"/>`,
		"fallback": "coolicons:lock-edit-corner-fill-round",
	});
}

export default Component;
