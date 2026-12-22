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

.inwdeeh5a {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M15 9v6a1.416 1.416 0 0 1-2.414 1L10 13.414a2 2 0 0 1 0-2.828L12.586 8A1.416 1.416 0 0 1 15 9");
}

.kw4lqh0td {
  d: path("M15 15a1.416 1.416 0 0 1-2.414 1L10 13.414a2 2 0 0 1 0-2.828L12.586 8A1.416 1.416 0 0 1 15 9Zm-2-4.586L11.414 12L13 13.586Z");
}
</style><g class="cuyn6tgcc"><path class="inwdeeh5a"/><path class="kw4lqh0td"/></g>`,
		"fallback": "coolicons:caret-left-bulk-round",
	});
}

export default Component;
