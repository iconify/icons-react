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
		"content": `<style>.c058vmdbs {
  d: path("M14.707 11.293a1 1 0 0 1 0 1.414l-4 4A1 1 0 0 1 9 16V8a1.002 1.002 0 0 1 1.707-.707ZM11 10.414v3.172L12.586 12Z");
}

.cuyn6tgcc {
  fill: currentColor;
}

.vt5rs3g7b {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("m10.707 7.293l4 4a1 1 0 0 1 0 1.414l-4 4A1 1 0 0 1 9 16V8a1.002 1.002 0 0 1 1.707-.707");
}
</style><g class="cuyn6tgcc"><path class="vt5rs3g7b"/><path class="c058vmdbs"/></g>`,
		"fallback": "coolicons:caret-right-bulk-sharp",
	});
}

export default Component;
