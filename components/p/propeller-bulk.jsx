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
		"content": `<style>.bncmxokme {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M8.831 12.34a2 2 0 0 1-.743-1.845l.802-5.77A2 2 0 0 1 10.871 3H12a2 2 0 0 1 2 2v5.962l.042.038l.287-.115a2 2 0 0 1 1.97.28l4.596 3.579a2 2 0 0 1 .503 2.578l-.565.978a2 2 0 0 1-2.732.732l-5.163-2.981l-.054.017l-.044.307a2 2 0 0 1-1.227 1.565l-5.398 2.191a2 2 0 0 1-2.484-.853l-.564-.978a2 2 0 0 1 .732-2.732l5.163-2.981l.012-.055Z");
}

.cuyn6tgcc {
  fill: currentColor;
}

.x8gse78cf {
  d: path("M9.236 12.032a3 3 0 1 1 5.527 2.338a3 3 0 0 1-5.527-2.338m2.057 1.875a1.001 1.001 0 1 0 1.414-1.417a1.001 1.001 0 0 0-1.414 1.417");
}
</style><g class="cuyn6tgcc"><path class="bncmxokme"/><path class="x8gse78cf"/></g>`,
		"fallback": "coolicons:propeller-bulk",
	});
}

export default Component;
