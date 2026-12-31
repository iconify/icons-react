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
		"content": `<style>.u7twzxb-m {
  fill: currentColor;
  d: path("M20.659 9.247c.217.19.341.465.341.753v11a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V10c0-.288.124-.563.341-.753l8-7c.378-.329.94-.329 1.318 0ZM8 13v1c0 1.087.283 2.142.969 3c.676.844 1.629 1.417 2.584 1.894a1 1 0 0 0 .894 0C14.546 17.845 15.999 16.581 16 14v-1a1 1 0 0 0-1-1c-.883 0-1.72-.349-2.445-.832a1 1 0 0 0-1.11 0C10.72 11.651 9.883 12 9 12a1 1 0 0 0-1 1");
}
</style><path class="u7twzxb-m"/>`,
		"fallback": "coolicons:house-shield-fill-sharp",
	});
}

export default Component;
