import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.cs8cw0b-o {
  fill: currentColor;
  d: path("M8.005 15c-.05 0-.1 0-.15-.02C7.615 14.9 2 13.06 2 8V3.65c0-.25.19-.46.43-.5c.03 0 2.923-.41 5.285-2.06c.17-.12.4-.12.57 0c2.372 1.66 5.255 2.06 5.285 2.06c.25.03.43.25.43.5V8c0 5.06-5.615 6.9-5.855 6.98c-.05.02-.1.02-.15.02zM3.001 4.07V8c0 3.9 4.153 5.65 5.004 5.97c.85-.32 5.004-2.07 5.004-5.97V4.07c-.9-.17-3.042-.69-5.004-1.97c-1.962 1.28-4.103 1.8-5.004 1.97");
}
</style><path class="cs8cw0b-o"/>`,
		"fallback": "fluent:shield-16-regular",
	});
}

export default Component;
