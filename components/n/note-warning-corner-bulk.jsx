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

.nw-kzcccn {
  d: path("M19 18a1 1 0 0 1-2 0v-3a1 1 0 0 1 2 0Zm-.99 2a1 1 0 0 1 0 2H18a1 1 0 0 1 0-2Z");
}

.xvk7f3xml {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M15 15v5a1 1 0 0 1-1 1H6a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v5.529a1.002 1.002 0 0 1-1.5.866A3 3 0 0 0 18 12c-.797 0-1.562.317-2.124.882A2.98 2.98 0 0 0 15 15");
}
</style><g class="cuyn6tgcc"><path class="xvk7f3xml"/><path class="nw-kzcccn"/></g>`,
		"fallback": "coolicons:note-warning-corner-bulk",
	});
}

export default Component;
