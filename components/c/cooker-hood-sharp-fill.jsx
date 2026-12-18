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
		"content": `<style>.b1z147bmy {
  fill: currentColor;
  fill-rule: evenodd;
  d: path("M3.5193 14L7 9.6492L7 4C7 3.4477 7.4477 3 8 3L16 3C16.5523 3 17 3.4477 17 4L17 9.6492L20.4807 14L22 14C22.5523 14 23 14.4477 23 15L23 20C23 20.5523 22.5523 21 22 21L2 21C1.4477 21 1 20.5523 1 20L1 15C1 14.4477 1.4477 14 2 14ZM3 16L3 19L21 19L21 16Z");
}
</style><path clip-rule="evenodd" class="b1z147bmy"/>`,
		"fallback": "keyline-icons:cooker-hood-sharp-fill",
	});
}

export default Component;
