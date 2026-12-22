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
		"content": `<style>.i6nrcd43v {
  fill: currentColor;
  d: path("M7 2h3a5 5 0 0 1 5 5v2h-4a3 3 0 1 0 0 6h4v2a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5m11.586 11H11a1 1 0 0 1 0-2h7.586l-1.293-1.293a1 1 0 0 1 1.414-1.414l3 3a1 1 0 0 1 .009 1.405l-.001.001l-.001.001l-.005.005l-.001.001l-.001.001l-3 3a1 1 0 0 1-1.414-1.414Z");
}
</style><path class="i6nrcd43v"/>`,
		"fallback": "coolicons:log-out-fill-round",
	});
}

export default Component;
