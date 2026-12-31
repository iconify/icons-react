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

.dh22tqbvr {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M12.707 10.293L22 19.586A1.416 1.416 0 0 1 21 22H5a3 3 0 0 1-3-3V3a1.416 1.416 0 0 1 2.414-1Z");
}

.gc5sgemzv {
  d: path("M5 8a1 1 0 0 1 0 2H3a1 1 0 0 1 0-2Zm2 6H3a1 1 0 0 1 0-2h4a1 1 0 0 1 0 2m-2 2a1 1 0 0 1 0 2H3a1 1 0 0 1 0-2Z");
}
</style><g class="cuyn6tgcc"><path class="dh22tqbvr"/><path class="gc5sgemzv"/></g>`,
		"fallback": "coolicons:ruler-triangle-bulk",
	});
}

export default Component;
