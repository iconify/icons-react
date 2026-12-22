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
		"content": `<style>.am-4_zb3e {
  fill: currentColor;
  d: path("m18.707 4.293l3 3a1 1 0 0 1 0 1.414l-3 3a1 1 0 0 1-1.414-1.414L18.586 9H16a.997.997 0 0 0-1 1v2a3 3 0 0 1-3 3h-2a.997.997 0 0 0-1 1v2a3 3 0 0 1-3 3H3a1 1 0 0 1 0-2h3a1 1 0 0 0 1-1v-2a3 3 0 0 1 3-3h2a.997.997 0 0 0 1-1v-2a3 3 0 0 1 3-3h2.586l-1.293-1.293a1 1 0 0 1 1.414-1.414");
}
</style><path class="am-4_zb3e"/>`,
		"fallback": "coolicons:rollout-fill-round",
	});
}

export default Component;
