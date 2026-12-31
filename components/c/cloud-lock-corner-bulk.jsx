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

.ljt4mvgou {
  d: path("M15 16.267V16a3 3 0 1 1 6 0v.267A2 2 0 0 1 22 18v2a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2v-2c0-.715.38-1.376 1-1.733M17 16h2a1 1 0 0 0-2 0");
}

.pmtpu0tue {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M7 20a6 6 0 0 1-.74-11.955c.51-1.382 1.37-2.642 2.568-3.516a6.2 6.2 0 0 1 4.178-1.188c.728.06 1.438.252 2.096.566c2.356 1.12 3.586 3.474 3.843 5.992A1.003 1.003 0 0 1 17.957 11a5 5 0 0 0-1.701.311a5 5 0 0 0-1.457.843a5 5 0 0 0-1.714 2.895a1 1 0 0 1-.203.436A4 4 0 0 0 12 18v1a1 1 0 0 1-1 1Z");
}
</style><g class="cuyn6tgcc"><path class="pmtpu0tue"/><path class="ljt4mvgou"/></g>`,
		"fallback": "coolicons:cloud-lock-corner-bulk",
	});
}

export default Component;
