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
		"content": `<style>.havwvacrk {
  fill: currentColor;
  d: path("M14.655 6.398A9.015 9.015 0 0 1 21 15v2a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-2a9.02 9.02 0 0 1 6.345-8.602a3 3 0 0 1 4.553-3.721a3 3 0 0 1 .757 3.721M11 5a1 1 0 1 0 2 0a1 1 0 0 0-2 0m4.623 6.377a5.04 5.04 0 0 0-2.38-1.347a1 1 0 0 0-.486 1.94a3.06 3.06 0 0 1 1.451.822c.403.398.687.9.822 1.451a1 1 0 0 0 1.94-.486a5.04 5.04 0 0 0-1.347-2.38M21 20a1 1 0 0 1 0 2H3a1 1 0 0 1 0-2Z");
}
</style><path class="havwvacrk"/>`,
		"fallback": "coolicons:cloche-fill-sharp",
	});
}

export default Component;
