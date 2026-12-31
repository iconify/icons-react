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
		"content": `<style>.q5zhbo6nf {
  fill: currentColor;
  d: path("M5.106 3.553A1 1 0 0 1 6 3h12c.379 0 .725.214.894.553L20.618 7H3.382ZM21 9v11a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9Zm-8.293 9.707l3-3a.999.999 0 1 0-1.414-1.414L13 15.586V12a1 1 0 0 0-2 0v3.586l-1.293-1.293a.999.999 0 1 0-1.414 1.414l3 3a1 1 0 0 0 1.414 0");
}
</style><path class="q5zhbo6nf"/>`,
		"fallback": "coolicons:package-download-fill-sharp",
	});
}

export default Component;
