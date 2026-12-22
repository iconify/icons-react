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
		"content": `<style>.bh5f_2n2f {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M12 18v2a1 1 0 0 1-1 1H6a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v4.337a1 1 0 0 1-1.333.943a5 5 0 0 0-6.582 3.768c-.031.16-.101.31-.203.437A4 4 0 0 0 12 18");
}

.cuyn6tgcc {
  fill: currentColor;
}

.ljt4mvgou {
  d: path("M15 16.267V16a3 3 0 1 1 6 0v.267A2 2 0 0 1 22 18v2a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2v-2c0-.715.38-1.376 1-1.733M17 16h2a1 1 0 0 0-2 0");
}
</style><g class="cuyn6tgcc"><path class="bh5f_2n2f"/><path class="ljt4mvgou"/></g>`,
		"fallback": "coolicons:note-lock-corner-bulk",
	});
}

export default Component;
