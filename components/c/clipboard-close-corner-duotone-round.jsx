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
		"content": `<style>.bm25t2b0a {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M12 16.019V20c-.002.336.038.674.12 1H9a4 4 0 0 1-4-4V9a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v3h-2.985A4 4 0 0 0 12 16.019");
}

.ft5dv1b6b {
  fill: none;
}

.uhfatvtbc {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M9 5a4 4 0 0 0-4 4v8a4 4 0 0 0 4 4h3m7-9V9a4 4 0 0 0-4-4M9 5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2M9 5a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2m1 11l4 4m0-4l-4 4");
}
</style><g class="ft5dv1b6b"><path class="bm25t2b0a"/><path class="uhfatvtbc"/></g>`,
		"fallback": "coolicons:clipboard-close-corner-duotone-round",
	});
}

export default Component;
