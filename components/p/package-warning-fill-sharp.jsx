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
		"content": `<style>.zfbtc6b9d {
  fill: currentColor;
  d: path("M5.106 3.553A1 1 0 0 1 6 3h12c.379 0 .725.214.894.553L20.618 7H3.382ZM21 9v11a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9Zm-8 3a1 1 0 0 0-2 0v3a1 1 0 0 0 2 0Zm-.99 5H12a1 1 0 0 0 0 2h.01a1 1 0 0 0 0-2");
}
</style><path class="zfbtc6b9d"/>`,
		"fallback": "coolicons:package-warning-fill-sharp",
	});
}

export default Component;
