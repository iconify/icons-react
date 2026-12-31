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
		"content": `<style>.tor48tbpt {
  fill: currentColor;
  d: path("M3.707 22.707a.999.999 0 1 1-1.414-1.414L5.586 18H3a1 1 0 0 1-1-1v-7a1 1 0 0 1 1-1h1.061a8 8 0 0 1 14.333-3.809l2.899-2.898a.999.999 0 1 1 1.414 1.414ZM6.082 9H8a1 1 0 0 1 1 1v4.586l7.961-7.962A6 6 0 0 0 6.082 9M21 9a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1h-8a1 1 0 0 1 0-2h7v-2h-4a1 1 0 0 1-1-1v-2.757L20.243 9Z");
}
</style><path class="tor48tbpt"/>`,
		"fallback": "coolicons:headset-off-fill-sharp",
	});
}

export default Component;
