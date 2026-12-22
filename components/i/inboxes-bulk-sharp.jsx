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

.s6-os_bwy {
  d: path("M8 8c.265 0 .52.105.707.293L10.414 10h3.172l1.707-1.707A1 1 0 0 1 16 8h5a1 1 0 0 1 0 2h-4.586l-1.707 1.707A1 1 0 0 1 14 12h-4a1 1 0 0 1-.707-.293L7.586 10H3a1 1 0 0 1 0-2Zm0 6c.265 0 .52.105.707.293L10.414 16h3.172l1.707-1.707A1 1 0 0 1 16 14h5a1 1 0 0 1 0 2h-4.586l-1.707 1.707A1 1 0 0 1 14 18h-4a1 1 0 0 1-.707-.293L7.586 16H3a1 1 0 0 1 0-2Z");
}

.vso4bm--n {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("m2.051 8.684l2-6A1 1 0 0 1 5 2h14a1 1 0 0 1 .949.684l2 6A1 1 0 0 1 22 9v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V9a1 1 0 0 1 .051-.316");
}
</style><g class="cuyn6tgcc"><path class="vso4bm--n"/><path class="s6-os_bwy"/></g>`,
		"fallback": "coolicons:inboxes-bulk-sharp",
	});
}

export default Component;
