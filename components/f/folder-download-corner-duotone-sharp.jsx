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

.mf5cj_b8v {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M11.127 20H3V4h7l2 2h9v5.535M15 18l3 3l3-3m-3 3v-6");
}

.wd9cdhb7v {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M12 6h9v5.535h-.99A4 4 0 0 0 18 11h-.018c-1.056 0-2.068.42-2.814 1.168l-3 3a4 4 0 0 0-1.041 3.857V20H3V4h7Z");
}
</style><g class="ft5dv1b6b"><path class="wd9cdhb7v"/><path class="mf5cj_b8v"/></g>`,
		"fallback": "coolicons:folder-download-corner-duotone-sharp",
	});
}

export default Component;
