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

.oewblwwrd {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M20 3a.998.998 0 0 1 .981 1.196l-1.766 8.827A1 1 0 0 1 20 14v7a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1v-7a1 1 0 0 1 .785-.977L7.019 4.196A1.003 1.003 0 0 1 8 3h4a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1Z");
}

.sug64v9cx {
  d: path("M3 9V4a1 1 0 0 1 1-1h6a1 1 0 0 1 0 2H5v3h4a1 1 0 0 1 0 2H4a1 1 0 0 1-1-1m7 4h8a1 1 0 0 1 0 2h-8a1 1 0 0 1 0-2m4 4h.01a1 1 0 0 1 0 2H14a1 1 0 0 1 0-2");
}
</style><g class="cuyn6tgcc"><path class="oewblwwrd"/><path class="sug64v9cx"/></g>`,
		"fallback": "coolicons:blender-bulk-sharp",
	});
}

export default Component;
