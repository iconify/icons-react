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
		"content": `<style>.ylw8d9lfp {
  fill: currentColor;
  d: path("M20.618 7H3.382l.724-1.447C4.649 4.469 5.658 3.001 7 3h10c1.341.001 2.351 1.468 2.894 2.552ZM18 12h-.018c-.79 0-1.548.314-2.106.874l-3.001 3.001a3.01 3.01 0 0 0-.479 3.626A1 1 0 0 1 11.529 21H6a3 3 0 0 1-3-3V9h18v2.529a1 1 0 0 1-1.499.867A3 3 0 0 0 18 12m-.707 9.707l-3-3a1 1 0 0 1 1.414-1.414L17 18.586V15a1 1 0 0 1 2 0v3.586l1.293-1.293a.999.999 0 1 1 1.414 1.414l-3 3a1 1 0 0 1-1.414 0");
}
</style><path class="ylw8d9lfp"/>`,
		"fallback": "coolicons:package-download-corner-fill",
	});
}

export default Component;
