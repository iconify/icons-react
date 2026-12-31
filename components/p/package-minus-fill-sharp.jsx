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
		"content": `<style>.ocjwb7g8y {
  fill: currentColor;
  d: path("M5.106 3.553A1 1 0 0 1 6 3h12c.379 0 .725.214.894.553L20.618 7H3.382ZM21 9v11a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9Zm-6 5H9a1 1 0 0 0 0 2h6a1 1 0 0 0 0-2");
}
</style><path class="ocjwb7g8y"/>`,
		"fallback": "coolicons:package-minus-fill-sharp",
	});
}

export default Component;
