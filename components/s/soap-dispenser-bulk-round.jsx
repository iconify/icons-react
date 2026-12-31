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

.n_veabewl {
  d: path("M12 2h1a3 3 0 0 1 3 3a1 1 0 0 1-2 0a.997.997 0 0 0-1-1v3a1 1 0 0 1-1 1h2a1 1 0 0 1 0 2h-4a1 1 0 0 1 0-2h2a1 1 0 0 1-1-1V4H9a1 1 0 0 1 0-2Z");
}

.r6rj-rb2u {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M9 8.126V8a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v.126A4.01 4.01 0 0 1 18 12v6a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4v-6a4.006 4.006 0 0 1 3-3.874");
}
</style><g class="cuyn6tgcc"><path class="r6rj-rb2u"/><path class="n_veabewl"/></g>`,
		"fallback": "coolicons:soap-dispenser-bulk-round",
	});
}

export default Component;
