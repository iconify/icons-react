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

.dwmi9cfoi {
  d: path("M19 17h2a1 1 0 0 1 0 2h-2v2a1 1 0 0 1-2 0v-2h-2a1 1 0 0 1 0-2h2v-2a1 1 0 0 1 2 0Z");
}

.pmndcmbkw {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M7 20a6 6 0 0 1-.74-11.955C6.794 6.596 7.715 5.283 9 4.408a6.17 6.17 0 0 1 4.398-1.022c2.541.382 4.394 2.241 5.164 4.639c.307.96.438 1.969.438 2.975a1 1 0 0 1-1 1a3 3 0 0 0-2.928 2.323a1 1 0 0 1-.749.749a3.01 3.01 0 0 0-2.233 3.678a1 1 0 0 1-.968 1.25Z");
}
</style><g class="cuyn6tgcc"><path class="pmndcmbkw"/><path class="dwmi9cfoi"/></g>`,
		"fallback": "coolicons:cloud-plus-corner-bulk-sharp",
	});
}

export default Component;
