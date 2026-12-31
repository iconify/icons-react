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
		"content": `<style>.x6nuzgl1w {
  fill: currentColor;
  d: path("M8 3h8c1.693 0 3.152 1.069 3.894 2.553L20.618 7H3.382l.724-1.447C4.848 4.069 6.307 3 8 3m13 6v7a5 5 0 0 1-1.464 3.536A5 5 0 0 1 16 21H8a5 5 0 0 1-5-5V9Zm-8 9v-2h2a1 1 0 0 0 0-2h-2v-2a1 1 0 0 0-2 0v2H9a1 1 0 0 0 0 2h2v2a1 1 0 0 0 2 0");
}
</style><path class="x6nuzgl1w"/>`,
		"fallback": "coolicons:package-plus-fill-round",
	});
}

export default Component;
