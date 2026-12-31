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

.rc_74y2we {
  d: path("M4 4a2 2 0 1 1 3.999-.001A2 2 0 0 1 4 4m6 0a2 2 0 1 1 3.999-.001A2 2 0 0 1 10 4m6 0a2 2 0 1 1 3.999-.001A2 2 0 0 1 16 4M4 20a2 2 0 1 1 3.999-.001A2 2 0 0 1 4 20m6 0a2 2 0 1 1 3.999-.001A2 2 0 0 1 10 20m6 0a2 2 0 1 1 3.999-.001A2 2 0 0 1 16 20");
}

.ywine5sxn {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M6 8h12a4 4 0 0 1 0 8H6a4 4 0 0 1 0-8");
}
</style><g class="cuyn6tgcc"><path class="ywine5sxn"/><path class="rc_74y2we"/></g>`,
		"fallback": "coolicons:meeting-table-bulk-round",
	});
}

export default Component;
