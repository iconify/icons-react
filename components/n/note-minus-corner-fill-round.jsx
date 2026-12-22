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
		"content": `<style>.q-uz5pgsv {
  fill: currentColor;
  d: path("M21 13a1 1 0 0 1-1 1h-5a2.94 2.94 0 0 0-1.709.531a2.998 2.998 0 0 0-.281 4.72A1 1 0 0 1 12.347 21H8a5 5 0 0 1-5-5V8a5 5 0 0 1 5-5h8a5 5 0 0 1 5 5Zm-6 3h6a1 1 0 0 1 0 2h-6a1 1 0 0 1 0-2");
}
</style><path class="q-uz5pgsv"/>`,
		"fallback": "coolicons:note-minus-corner-fill-round",
	});
}

export default Component;
