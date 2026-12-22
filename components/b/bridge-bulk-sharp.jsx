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
		"content": `<style>.cdzcrbnrg {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1h-5a1 1 0 0 1-1-1v-4a3 3 0 1 0-6 0v4a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1");
}

.cuyn6tgcc {
  fill: currentColor;
}

.zwoapcbll {
  d: path("M21 5a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1h-5a1 1 0 0 1-1-1v-4a3 3 0 1 0-6 0v4a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1ZM4 7v10h3v-3a5 5 0 0 1 10 0v3h3V7Z");
}
</style><g class="cuyn6tgcc"><path class="cdzcrbnrg"/><path class="zwoapcbll"/></g>`,
		"fallback": "coolicons:bridge-bulk-sharp",
	});
}

export default Component;
