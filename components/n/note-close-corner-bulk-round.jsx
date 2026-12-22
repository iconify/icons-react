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
		"content": `<style>.cuyn6tgcc {
  fill: currentColor;
}

.i_ijzcb_u {
  d: path("m18 16.586l1.293-1.293a.999.999 0 1 1 1.414 1.414L19.414 18l1.293 1.293a.999.999 0 1 1-1.414 1.414L18 19.414l-1.293 1.293a.999.999 0 1 1-1.414-1.414L16.586 18l-1.293-1.293a.999.999 0 1 1 1.414-1.414Z");
}

.s8rt1n5ry {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M21 8v4a1 1 0 0 1-1 1h-3.981A2.993 2.993 0 0 0 13 16.019V20a1 1 0 0 1-1 1H8a5 5 0 0 1-5-5V8a5 5 0 0 1 5-5h8a5 5 0 0 1 5 5");
}
</style><g class="cuyn6tgcc"><path class="s8rt1n5ry"/><path class="i_ijzcb_u"/></g>`,
		"fallback": "coolicons:note-close-corner-bulk-round",
	});
}

export default Component;
