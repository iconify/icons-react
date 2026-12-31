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

.h98593p0p {
  d: path("M15 16a3 3 0 1 1 6 0a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1h-6a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1m2 0h2a1 1 0 0 0-2 0");
}

.qojx2vbkr {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M7 20a6 6 0 0 1-.74-11.955c.51-1.382 1.37-2.642 2.568-3.516a6.2 6.2 0 0 1 4.178-1.188c.728.06 1.438.252 2.096.566c2.356 1.12 3.586 3.474 3.843 5.992A1.003 1.003 0 0 1 17.957 11a5 5 0 0 0-2.87.93a5 5 0 0 0-1.811 2.414c-.056.16-.152.302-.278.415A3 3 0 0 0 12 17v2a1 1 0 0 1-1 1Z");
}
</style><g class="cuyn6tgcc"><path class="qojx2vbkr"/><path class="h98593p0p"/></g>`,
		"fallback": "coolicons:cloud-lock-corner-bulk-sharp",
	});
}

export default Component;
