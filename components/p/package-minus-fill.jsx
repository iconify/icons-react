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
		"content": `<style>.nfbr3bwan {
  fill: currentColor;
  d: path("M7 3h10c1.348.001 2.357 1.478 2.894 2.553L20.618 7H3.382l.724-1.447C4.643 4.478 5.652 3.001 7 3m14 6v9a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3V9Zm-6 5H9a1 1 0 0 0 0 2h6a1 1 0 0 0 0-2");
}
</style><path class="nfbr3bwan"/>`,
		"fallback": "coolicons:package-minus-fill",
	});
}

export default Component;
