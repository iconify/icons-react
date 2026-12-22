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
		"content": `<style>.h3gxzxb1o {
  fill: currentColor;
  d: path("M17.117 12H15a2.99 2.99 0 0 0-3 3v6a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V10c0-.288.124-.563.341-.753l8-7c.378-.329.94-.329 1.318 0l8 7a1.002 1.002 0 0 1-.331 1.698l-2.883 1a1 1 0 0 1-.328.055m4.59 3.707l-6 6a.999.999 0 1 1-1.414-1.414l6-6a.999.999 0 1 1 1.414 1.414M15 14h.01a1 1 0 0 1 0 2H15a1 1 0 0 1 0-2m6 8h-.01a1 1 0 0 1 0-2H21a1 1 0 0 1 0 2");
}
</style><path class="h3gxzxb1o"/>`,
		"fallback": "coolicons:house-percent-corner-fill-sharp",
	});
}

export default Component;
