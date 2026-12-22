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
		"content": `<style>.f7axzacxp {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M13 3H9a4 4 0 0 0-4 4v10a4 4 0 0 0 4 4h3.355M19 13V9m-6-6l6 6m-6-6v4a2 2 0 0 0 2 2h4m-4 8h6");
}

.ft5dv1b6b {
  fill: none;
}

.z-6-cndcj {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M19 9v4h-4a3.998 3.998 0 0 0-2.645 7v1H9a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4h4Zm-6-3a2.003 2.003 0 0 0 2 2h2l-4-4Z");
}
</style><g class="ft5dv1b6b"><path class="z-6-cndcj"/><path class="f7axzacxp"/></g>`,
		"fallback": "coolicons:file-minus-corner-duotone-round",
	});
}

export default Component;
