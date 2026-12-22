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
		"content": `<style>.ob0xmibpd {
  fill: currentColor;
  d: path("M15 14.99V21a1 1 0 0 1-1 1H8a5 5 0 0 1-5-5v-5.185c0-1.442.622-2.813 1.708-3.763l3.999-3.5a5 5 0 0 1 6.586.001l4 3.499a5 5 0 0 1 1.182 1.532c.292.582.466 1.217.511 1.867a.999.999 0 0 1-1.495.939A3 3 0 0 0 18 12a2.993 2.993 0 0 0-3 2.99m4 .01v3a1 1 0 0 1-2 0v-3a1 1 0 0 1 2 0m-1 5h.01a1 1 0 0 1 0 2H18a1 1 0 0 1 0-2");
}
</style><path class="ob0xmibpd"/>`,
		"fallback": "coolicons:house-warning-corner-fill-round",
	});
}

export default Component;
