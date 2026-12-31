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
		"content": `<style>.xoz9mbceq {
  fill: currentColor;
  d: path("M20.618 7H3.382l.724-1.447C4.847 4.072 6.31 3.001 8 3h8c1.69.001 3.153 1.072 3.894 2.552ZM21 13a1 1 0 0 1-1 1h-5a2.94 2.94 0 0 0-1.709.531a2.998 2.998 0 0 0-.281 4.72A1 1 0 0 1 12.347 21H8a5 5 0 0 1-5-5V9h18Zm-6 3h6a1 1 0 0 1 0 2h-6a1 1 0 0 1 0-2");
}
</style><path class="xoz9mbceq"/>`,
		"fallback": "coolicons:package-minus-corner-fill-round",
	});
}

export default Component;
