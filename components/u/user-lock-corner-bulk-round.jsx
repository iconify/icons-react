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
		"content": `<style>.cuyn6tgcc {
  fill: currentColor;
}

.fjedepb0w {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M4 7a5 5 0 1 1 10.001.001A5 5 0 0 1 4 7m7.337 15H3a1 1 0 0 1-1-1a7 7 0 0 1 2.016-4.915a6.98 6.98 0 0 1 4.92-2.084a7 7 0 0 1 3.491.894a.997.997 0 0 1 .354 1.41a4.94 4.94 0 0 0-.753 2.123a4.94 4.94 0 0 0 .252 2.239A1 1 0 0 1 11.337 22");
}

.h5dp95ttw {
  d: path("M19 22h-2a3 3 0 0 1-2-5.236V16a3 3 0 1 1 6 0v.764A3 3 0 0 1 19 22M2.55 18.275a7 7 0 0 1 4.027-3.842a7 7 0 0 1 5.556.306a1 1 0 0 1 .446 1.342a1 1 0 0 1-1.342.446A4.9 4.9 0 0 0 9 16a4.995 4.995 0 0 0-5 5a1 1 0 0 1-2 0a6.9 6.9 0 0 1 .55-2.725M19 16a1 1 0 0 0-2 0Z");
}
</style><g class="cuyn6tgcc"><path class="fjedepb0w"/><path class="h5dp95ttw"/></g>`,
		"fallback": "coolicons:user-lock-corner-bulk-round",
	});
}

export default Component;
