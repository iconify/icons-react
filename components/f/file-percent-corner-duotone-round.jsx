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
		"content": `<style>.f2gyakbsg {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M13 3H9a4 4 0 0 0-4 4v10a4 4 0 0 0 4 4h2m8-10V9m-6-6l6 6m-6-6v4a2 2 0 0 0 2 2h4m2 6l-6 6m0-6h.01M21 21h-.01");
}

.ft5dv1b6b {
  fill: none;
}

.wq5tukbxt {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M19 9v2h-4a4 4 0 0 0-4 4v6H9a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4h4Zm-6-3a2.003 2.003 0 0 0 2 2h2l-4-4Z");
}
</style><g class="ft5dv1b6b"><path class="wq5tukbxt"/><path class="f2gyakbsg"/></g>`,
		"fallback": "coolicons:file-percent-corner-duotone-round",
	});
}

export default Component;
