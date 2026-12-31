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
		"content": `<style>.cp95y88eg {
  fill: currentColor;
  d: path("M10 3c.265 0 .52.105.707.293L12.414 5H21a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Zm.832 4.236a3 3 0 1 0 2.338 5.527a3 3 0 0 0-2.338-5.527M8 19h8a1 1 0 0 0 1-1c0-.583-.158-1.152-.443-1.659a4.1 4.1 0 0 0-1.129-1.262C14.45 14.345 13.214 14 12 14s-2.45.345-3.428 1.079a4.1 4.1 0 0 0-1.129 1.262A3.4 3.4 0 0 0 7 18a1 1 0 0 0 1 1");
}
</style><path class="cp95y88eg"/>`,
		"fallback": "coolicons:folder-user-fill-sharp",
	});
}

export default Component;
