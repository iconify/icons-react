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
		"content": `<style>.ovlvjs19a {
  fill: currentColor;
  d: path("M2 18V6a3 3 0 0 1 3-3h14a3 3 0 0 1 3 3v6a1 1 0 0 1-2 0V9H4v9a1 1 0 0 0 1 1h6.127a1 1 0 0 1 0 2H5a3 3 0 0 1-3-3m13.707-.707L17 18.586l3.293-3.293a.999.999 0 1 1 1.414 1.414l-4 4a1 1 0 0 1-1.414 0l-2-2a1 1 0 0 1 1.414-1.414");
}
</style><path class="ovlvjs19a"/>`,
		"fallback": "coolicons:window-check-corner-fill",
	});
}

export default Component;
