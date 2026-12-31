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

.htlzih07f {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M18.75 12.09a3.006 3.006 0 0 0-3.678 2.233a1 1 0 0 1-.749.749a3.01 3.01 0 0 0-2.233 3.678a1 1 0 0 1-.953 1.25A9 9 0 0 1 2.166 9.278A8.998 8.998 0 0 1 20 11.137a1 1 0 0 1-1.25.953");
}

.ljnof5ifb {
  d: path("M17.45 8.276A7.001 7.001 0 1 0 11 18a1 1 0 0 1 0 2a8.9 8.9 0 0 1-3.504-.708a8.9 8.9 0 0 1-2.86-1.928a9 9 0 0 1-.002-12.726a9.01 9.01 0 0 1 9.87-1.93A8.99 8.99 0 0 1 20 11a1 1 0 0 1-2 0a6.9 6.9 0 0 0-.55-2.724M12 10h2a1 1 0 0 1 0 2h-3a1 1 0 0 1-1-1V7a1 1 0 0 1 2 0Zm7 7h2a1 1 0 0 1 0 2h-2v2a1 1 0 0 1-2 0v-2h-2a1 1 0 0 1 0-2h2v-2a1 1 0 0 1 2 0Z");
}
</style><g class="cuyn6tgcc"><path class="htlzih07f"/><path class="ljnof5ifb"/></g>`,
		"fallback": "coolicons:clock-plus-bulk-round",
	});
}

export default Component;
