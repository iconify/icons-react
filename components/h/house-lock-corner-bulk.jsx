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

.t06hvfbcp {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M12 18v2c-.002.268.023.538.075.8a1 1 0 0 1-.98 1.2H6a3 3 0 0 1-3-3v-8.092c0-.865.374-1.689 1.024-2.258l6-5.251a3.004 3.004 0 0 1 3.951 0l6.001 5.25c.415.361.722.83.885 1.355a1 1 0 0 1-1.272 1.249a4.9 4.9 0 0 0-2.101-.233a5.005 5.005 0 0 0-4.403 4.028c-.031.16-.101.31-.203.437A4 4 0 0 0 12 18");
}
</style><g class="cuyn6tgcc"><path class="t06hvfbcp"/><path class="ljt4mvgou"/></g>`,
		"fallback": "coolicons:house-lock-corner-bulk",
	});
}

export default Component;
