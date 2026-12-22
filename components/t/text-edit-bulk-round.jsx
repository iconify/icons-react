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

.gxxo8jwwt {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M8 12c0-.265.105-.52.293-.707L16.586 3a2 2 0 0 1 2.828 0L21 4.586a2 2 0 0 1 0 2.828l-8.293 8.293A1 1 0 0 1 12 16H9a1 1 0 0 1-1-1Z");
}

.owipazk1p {
  d: path("m15.707 5.293l3 3a.999.999 0 1 1-1.414 1.414l-3-3a.999.999 0 1 1 1.414-1.414m-10.414 12a1 1 0 0 1 1.414 0l3 3a.999.999 0 1 1-1.414 1.414L6 19.414l-2.293 2.293a.999.999 0 1 1-1.414-1.414ZM21 22h-8a1 1 0 0 1 0-2h8a1 1 0 0 1 0 2");
}
</style><g class="cuyn6tgcc"><path class="gxxo8jwwt"/><path class="owipazk1p"/></g>`,
		"fallback": "coolicons:text-edit-bulk-round",
	});
}

export default Component;
