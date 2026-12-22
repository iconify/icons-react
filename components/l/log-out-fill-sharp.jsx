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
		"content": `<style>.du1yf95uq {
  fill: currentColor;
  d: path("M2 3a1 1 0 0 1 1-1h11a1 1 0 0 1 1 1v6h-4a3 3 0 1 0 0 6h4v6a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1Zm16.586 10H11a1 1 0 0 1 0-2h7.586l-1.293-1.293a1 1 0 0 1 1.414-1.414l3 3a1 1 0 0 1 .009 1.405l-.001.001l-.001.001l-.005.005l-.001.001l-.001.001l-3 3a1 1 0 0 1-1.414-1.414Z");
}
</style><path class="du1yf95uq"/>`,
		"fallback": "coolicons:log-out-fill-sharp",
	});
}

export default Component;
