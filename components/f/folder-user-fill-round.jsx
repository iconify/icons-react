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
		"content": `<style>.f42unebbk {
  fill: currentColor;
  d: path("M12.414 5H17a5 5 0 0 1 5 5v6a5 5 0 0 1-1.464 3.536A5 5 0 0 1 17 21H7a5 5 0 0 1-5-5V6a3 3 0 0 1 3-3h5c.265 0 .52.105.707.293Zm-1.582 2.236a3 3 0 1 0 2.338 5.527a3 3 0 0 0-2.338-5.527M8 19h8a1 1 0 0 0 1-1c0-.583-.158-1.152-.443-1.659a4.1 4.1 0 0 0-1.129-1.262C14.45 14.345 13.214 14 12 14s-2.45.345-3.428 1.079a4.1 4.1 0 0 0-1.129 1.262A3.4 3.4 0 0 0 7 18a1 1 0 0 0 1 1");
}
</style><path class="f42unebbk"/>`,
		"fallback": "coolicons:folder-user-fill-round",
	});
}

export default Component;
