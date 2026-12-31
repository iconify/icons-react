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

.f3k4racyl {
  d: path("M15 16a3 3 0 1 1 6 0a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1h-6a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1m2 0h2a1 1 0 0 0-2 0M6 19h3a1 1 0 0 1 0 2H6a1 1 0 0 1 0-2");
}

.xwc2fvbpj {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M4 3h16a1 1 0 0 1 1 1v6.337a1.002 1.002 0 0 1-1.333.943a4.9 4.9 0 0 0-1.936-.279a5 5 0 0 0-1.894.485a5 5 0 0 0-1.566 1.173a5 5 0 0 0-.995 1.685a1 1 0 0 1-.278.415A3 3 0 0 0 12 17a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1");
}
</style><g class="cuyn6tgcc"><path class="xwc2fvbpj"/><path class="f3k4racyl"/></g>`,
		"fallback": "coolicons:monitor-lock-corner-bulk-sharp",
	});
}

export default Component;
