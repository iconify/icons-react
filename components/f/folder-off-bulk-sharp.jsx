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

.m4nhop44g {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M22 18.757L6.243 3H10c.265 0 .52.105.707.293L12.414 5H21a1 1 0 0 1 1 1ZM20 21H3a1 1 0 0 1-1-1V4c0-.265.105-.52.293-.707Z");
}

.popaz21gp {
  d: path("M1.293 3.707a.999.999 0 1 1 1.414-1.414l19 19a.999.999 0 1 1-1.414 1.414Z");
}
</style><g class="cuyn6tgcc"><path class="m4nhop44g"/><path class="popaz21gp"/></g>`,
		"fallback": "coolicons:folder-off-bulk-sharp",
	});
}

export default Component;
