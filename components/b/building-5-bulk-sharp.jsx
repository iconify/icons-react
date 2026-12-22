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

.gd-4pggfu {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M4 3a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1Z");
}

.kfg7n_g5s {
  d: path("M9 7h1a1 1 0 0 1 0 2H9a1 1 0 0 1 0-2m5 0h1a1 1 0 0 1 0 2h-1a1 1 0 0 1 0-2m-5 4h1a1 1 0 0 1 0 2H9a1 1 0 0 1 0-2m5 0h1a1 1 0 0 1 0 2h-1a1 1 0 0 1 0-2m-5 4h1a1 1 0 0 1 0 2H9a1 1 0 0 1 0-2m5 0h1a1 1 0 0 1 0 2h-1a1 1 0 0 1 0-2M3 22a1 1 0 0 1 0-2h18a1 1 0 0 1 0 2Z");
}
</style><g class="cuyn6tgcc"><path class="gd-4pggfu"/><path class="kfg7n_g5s"/></g>`,
		"fallback": "coolicons:building-5-bulk-sharp",
	});
}

export default Component;
