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

.mrac7tbiy {
  d: path("M13 17.998a5 5 0 1 1 10-.003a5 5 0 0 1-10 .007V18ZM15 18a3 3 0 1 0 6 0a3 3 0 0 0-6 0m2-1a1 1 0 0 1 2 0a1 1 0 0 1 0 2h-1a1 1 0 0 1-1-1Z");
}

.mv6l6ebmk {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M10.247 21H8a5 5 0 0 1-5-5V8a5 5 0 0 1 5-5h8a5 5 0 0 1 5 5v2.247a1 1 0 0 1-1.25.968a7 7 0 0 0-3.594.027a7.01 7.01 0 0 0-4.941 8.508a.997.997 0 0 1-.968 1.25");
}
</style><g class="cuyn6tgcc"><path class="mv6l6ebmk"/><path class="mrac7tbiy"/></g>`,
		"fallback": "coolicons:note-clock-corner-bulk-round",
	});
}

export default Component;
