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
		"content": `<style>.rqv9x112e {
  fill: currentColor;
  d: path("M7 3v18H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Zm2 18V3h11a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1Zm3-14a1 1 0 0 0 0 2h4a1 1 0 0 0 0-2Zm4 4h-4a1 1 0 0 0 0 2h4a1 1 0 0 0 0-2");
}
</style><path class="rqv9x112e"/>`,
		"fallback": "coolicons:notebook-fill-sharp",
	});
}

export default Component;
