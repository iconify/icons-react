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
		"content": `<style>.a4k1eccqt {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M12 6h9v5.471h-.977a6.832 6.832 0 0 0-8.778 7.572V20H3V4h7Z");
}

.ft5dv1b6b {
  fill: none;
}

.mt_c3bb2g {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M11.245 20H3V4h7l2 2h9v5.471M20 20a2.828 2.828 0 1 1-4-4a2.828 2.828 0 0 1 4 4m0 0l2 2");
}
</style><g class="ft5dv1b6b"><path class="a4k1eccqt"/><path class="mt_c3bb2g"/></g>`,
		"fallback": "coolicons:folder-search-corner-duotone-sharp",
	});
}

export default Component;
