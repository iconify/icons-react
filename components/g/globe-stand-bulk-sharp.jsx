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

.kkxpgyblt {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M6 9a5 5 0 1 1 10.001.001A5 5 0 0 1 6 9");
}

.x-mr2sb3q {
  d: path("M12 17.946V20h3a1 1 0 0 1 0 2H7a1 1 0 0 1 0-2h3v-2.055a9 9 0 0 1-2.444-.63a8.9 8.9 0 0 1-2.92-1.951A1 1 0 0 1 6.05 13.95a6.9 6.9 0 0 0 2.271 1.517a6.997 6.997 0 0 0 9.146-9.146A6.9 6.9 0 0 0 15.95 4.05a1 1 0 1 1 1.414-1.414a9 9 0 0 1 2.129 9.342A9 9 0 0 1 12 17.946");
}
</style><g class="cuyn6tgcc"><path class="kkxpgyblt"/><path class="x-mr2sb3q"/></g>`,
		"fallback": "coolicons:globe-stand-bulk-sharp",
	});
}

export default Component;
