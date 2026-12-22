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

.t0w50yezu {
  d: path("M14 3a2 2 0 0 1 2 2v6h3c.203-.001.402.047.582.14c.712.371.835 1.242.549 1.932a2 2 0 0 1-.424.635l-6 6a2.414 2.414 0 0 1-3.414 0l-6-6a2 2 0 0 1-.424-.635c-.286-.69-.163-1.561.549-1.932c.18-.093.379-.141.582-.14h3V5a2 2 0 0 1 2-2Zm-4 2v6a2 2 0 0 1-2 2H6.414l5.293 5.293a.414.414 0 0 0 .586 0L17.586 13H16a2 2 0 0 1-2-2V5Z");
}

.x9cmsbc3h {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M10 3h4a2 2 0 0 1 2 2v6h3c.203-.001.402.047.582.14c.712.371.835 1.242.549 1.932a2 2 0 0 1-.424.635l-6 6a2.414 2.414 0 0 1-3.414 0l-6-6a2 2 0 0 1-.424-.635c-.286-.69-.163-1.561.549-1.932c.18-.093.379-.141.582-.14h3V5a2 2 0 0 1 2-2");
}
</style><g class="cuyn6tgcc"><path class="x9cmsbc3h"/><path class="t0w50yezu"/></g>`,
		"fallback": "coolicons:arrow-big-down-bulk",
	});
}

export default Component;
