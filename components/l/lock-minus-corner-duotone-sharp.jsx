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

.h5wxx8xuc {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M20 13h-5a3.998 3.998 0 0 0-2.645 7v1H4V9h16Z");
}

.u96_iacvm {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M12.355 21H4V9h16v4M8 9V7a4 4 0 0 1 8 0v2m-1 8h6");
}
</style><g class="ft5dv1b6b"><path class="h5wxx8xuc"/><path class="u96_iacvm"/></g>`,
		"fallback": "coolicons:lock-minus-corner-duotone-sharp",
	});
}

export default Component;
