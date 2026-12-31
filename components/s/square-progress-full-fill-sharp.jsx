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
		"content": `<style>.tbjymtbyi {
  fill: currentColor;
  d: path("M2 3a1 1 0 0 1 1-1h18a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1Zm2 17h16V4H4Zm2-8a6 6 0 1 1 12 0a6 6 0 0 1-12 0");
}
</style><path class="tbjymtbyi"/>`,
		"fallback": "coolicons:square-progress-full-fill-sharp",
	});
}

export default Component;
