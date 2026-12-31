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
		"content": `<style>.ezft_mllo {
  fill: currentColor;
  d: path("m3.382 7l.724-1.447C4.643 4.478 5.652 3.001 7 3h10c1.348.001 2.357 1.478 2.894 2.553L20.618 7ZM21 9v9a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3V9Z");
}
</style><path class="ezft_mllo"/>`,
		"fallback": "coolicons:package-fill",
	});
}

export default Component;
