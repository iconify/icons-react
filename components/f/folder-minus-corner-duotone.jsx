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

.iswq-ve8u {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M11.535 20H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h5l2 2h7a2 2 0 0 1 2 2v5m-6 4h6");
}

.zl9evekku {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M19 6a2 2 0 0 1 2 2v5h-6a4.001 4.001 0 0 0-3.465 6.011V20H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h5l2 2Z");
}
</style><g class="ft5dv1b6b"><path class="zl9evekku"/><path class="iswq-ve8u"/></g>`,
		"fallback": "coolicons:folder-minus-corner-duotone",
	});
}

export default Component;
