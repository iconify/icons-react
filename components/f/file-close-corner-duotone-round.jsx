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

.ntpl-gu1f {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M19 9v3h-2.985A4 4 0 0 0 12 16.019V20c-.002.336.038.674.12 1H9a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4h4Zm-6-3a2.003 2.003 0 0 0 2 2h2l-4-4Z");
}

.q26-9pi9p {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M13 3H9a4 4 0 0 0-4 4v10a4 4 0 0 0 4 4h3m7-9V9m-6-6l6 6m-6-6v4a2 2 0 0 0 2 2h4m-3 7l4 4m0-4l-4 4");
}
</style><g class="ft5dv1b6b"><path class="ntpl-gu1f"/><path class="q26-9pi9p"/></g>`,
		"fallback": "coolicons:file-close-corner-duotone-round",
	});
}

export default Component;
