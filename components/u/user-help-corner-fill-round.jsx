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
		"content": `<style>.kctxf5cis {
  fill: currentColor;
  d: path("M4 7a5 5 0 1 1 10.001.001A5 5 0 0 1 4 7m11 9a3 3 0 1 1 3 3a1 1 0 0 1 0-2a1.001 1.001 0 0 0 .707-1.707a1 1 0 0 0-1.094-.215A.99.99 0 0 0 17 16a1 1 0 0 1-2 0m-1.791 1.116l1.405 3.513A.998.998 0 0 1 13.686 22H3a1 1 0 0 1-1-1a7.002 7.002 0 0 1 10.499-6.065a1 1 0 0 1 .5.902c-.015.435.048.873.21 1.278ZM18 20h.01a1 1 0 0 1 0 2H18a1 1 0 0 1 0-2");
}
</style><path class="kctxf5cis"/>`,
		"fallback": "coolicons:user-help-corner-fill-round",
	});
}

export default Component;
