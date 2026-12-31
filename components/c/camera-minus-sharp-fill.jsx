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
		"content": `<style>.k5wpms1-c {
  fill: currentColor;
  fill-rule: evenodd;
  d: path("M2 5L7 5L8.2001 3.4C8.389 3.1482 8.6854 3 9.0001 3L14.9999 3C15.3146 3 15.611 3.1482 15.7999 3.4L17 5L22 5C22.5523 5 23 5.4477 23 6L23 20C23 20.5523 22.5523 21 22 21L2 21C1.4477 21 1 20.5523 1 20L1 6C1 5.4477 1.4477 5 2 5ZM16 12L8 12L8 14L16 14Z");
}
</style><path clip-rule="evenodd" class="k5wpms1-c"/>`,
		"fallback": "keyline-icons:camera-minus-sharp-fill",
	});
}

export default Component;
