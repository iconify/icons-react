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
		"content": `<style>.ft5dv1b6b {
  fill: none;
}

.h-hsgrc4y {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M12 6h9v5.12a4 4 0 0 0-1-.12h-4a4 4 0 0 0-4 4v5H3V4h7Z");
}

.tn29i5x2c {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M12 20H3V4h7l2 2h9v5m-5 4v6m4-6v6");
}
</style><g class="ft5dv1b6b"><path class="h-hsgrc4y"/><path class="tn29i5x2c"/></g>`,
		"fallback": "coolicons:folder-pause-corner-duotone-sharp",
	});
}

export default Component;
