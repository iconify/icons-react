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

.eci6rwa5k {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M8.381 11.985a1 1 0 0 1-.371-.923l1-7.2A1 1 0 0 1 10 3h3a1 1 0 0 1 1 1v6.962l.042.038l.82-.327a1 1 0 0 1 .984.14l5.736 4.466a1 1 0 0 1 .251 1.289l-1.5 2.598a1 1 0 0 1-1.366.366l-6.029-3.481l-.054.017l-.126.874a1 1 0 0 1-.614.783l-6.735 2.734a1 1 0 0 1-1.242-.427l-1.5-2.598a1 1 0 0 1 .366-1.366l6.029-3.481l.012-.055Z");
}

.x8gse78cf {
  d: path("M9.236 12.032a3 3 0 1 1 5.527 2.338a3 3 0 0 1-5.527-2.338m2.057 1.875a1.001 1.001 0 1 0 1.414-1.417a1.001 1.001 0 0 0-1.414 1.417");
}
</style><g class="cuyn6tgcc"><path class="eci6rwa5k"/><path class="x8gse78cf"/></g>`,
		"fallback": "coolicons:propeller-bulk-sharp",
	});
}

export default Component;
