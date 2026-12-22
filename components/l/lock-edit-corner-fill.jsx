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
		"content": `<style>.kudq3hbgq {
  fill: currentColor;
  d: path("M7 8V7a5 5 0 0 1 10 0v1.801q.04.202-.001.405l-.369 1.755c-.051.241-.19.456-.389.601q-.195.143-.366.313l-4 4A3 3 0 0 0 11 18v3a1 1 0 0 1-1 1H6a3 3 0 0 1-3-3v-8a3 3 0 0 1 3-3Zm8-1a3 3 0 1 0-6 0v1h6Zm-2 14v-3c0-.265.105-.52.293-.707L16.586 14a2 2 0 0 1 2.828 0L21 15.586a2 2 0 0 1 0 2.828l-3.293 3.293A1 1 0 0 1 17 22h-3a1 1 0 0 1-1-1");
}
</style><path class="kudq3hbgq"/>`,
		"fallback": "coolicons:lock-edit-corner-fill",
	});
}

export default Component;
