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
		"content": `<style>.aec7lkj0a {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M3.196 21.981a1 1 0 0 1-1.177-1.177l.935-4.673A9.946 9.946 0 0 1 19.032 4.968A9.945 9.945 0 0 1 7.869 21.046Z");
}

.cuyn6tgcc {
  fill: currentColor;
}

.xz1d4xbfr {
  d: path("M8.315 9.443a4.001 4.001 0 0 1 7.37 3.114A3.99 3.99 0 0 1 12 15a1 1 0 0 1 0-2a2 2 0 1 0-2-2a1 1 0 0 1-2 0a4 4 0 0 1 .315-1.557M12.01 16a1 1 0 0 1 0 2H12a1 1 0 0 1 0-2Z");
}
</style><g class="cuyn6tgcc"><path class="aec7lkj0a"/><path class="xz1d4xbfr"/></g>`,
		"fallback": "coolicons:chat-circle-help-bulk-sharp",
	});
}

export default Component;
