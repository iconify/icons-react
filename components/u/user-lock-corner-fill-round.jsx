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
		"content": `<style>.xx3_-tmzd {
  fill: currentColor;
  d: path("M4 7a5 5 0 1 1 10.001.001A5 5 0 0 1 4 7m15 15h-2a3 3 0 0 1-2-5.236V16a3 3 0 1 1 6 0v.764A3 3 0 0 1 19 22m-7.663 0H3a1 1 0 0 1-1-1a7 7 0 0 1 2.016-4.915a6.98 6.98 0 0 1 4.92-2.084a7 7 0 0 1 3.491.894a.997.997 0 0 1 .354 1.41a4.94 4.94 0 0 0-.753 2.123a4.94 4.94 0 0 0 .252 2.239A1 1 0 0 1 11.337 22M19 16a1 1 0 0 0-2 0Zm-2 4h2a1 1 0 0 0 0-2h-2a1 1 0 0 0 0 2");
}
</style><path class="xx3_-tmzd"/>`,
		"fallback": "coolicons:user-lock-corner-fill-round",
	});
}

export default Component;
