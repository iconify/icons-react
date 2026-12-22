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
		"content": `<style>.a-k0ufh9d {
  fill: currentColor;
  d: path("M20.659 9.247c.217.19.341.465.341.753v11a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V10c0-.288.124-.563.341-.753l8-7c.378-.329.94-.329 1.318 0ZM8.315 12.443a4 4 0 1 0 7.37 3.114a4 4 0 0 0-7.37-3.114");
}
</style><path class="a-k0ufh9d"/>`,
		"fallback": "coolicons:house-circle-fill-sharp",
	});
}

export default Component;
