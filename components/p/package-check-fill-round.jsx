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
		"content": `<style>.eia5rcc9b {
  fill: currentColor;
  d: path("M8 3h8c1.693 0 3.152 1.069 3.894 2.553L20.618 7H3.382l.724-1.447C4.848 4.069 6.307 3 8 3m13 6v7a5 5 0 0 1-1.464 3.536A5 5 0 0 1 16 21H8a5 5 0 0 1-5-5V9Zm-10 6.586l-1.293-1.293a.999.999 0 1 0-1.414 1.414l2 2a1 1 0 0 0 1.414 0l4-4a.999.999 0 1 0-1.414-1.414Z");
}
</style><path class="eia5rcc9b"/>`,
		"fallback": "coolicons:package-check-fill-round",
	});
}

export default Component;
