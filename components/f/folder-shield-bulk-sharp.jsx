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

.mxhhmw4ix {
  d: path("M16 11v1c0 1.087-.283 2.142-.969 3c-.676.844-1.629 1.417-2.584 1.894a1 1 0 0 1-.894 0C9.454 15.845 8.001 14.581 8 12v-1a1 1 0 0 1 1-1c.883 0 1.72-.349 2.445-.832a1 1 0 0 1 1.11 0C13.28 9.651 14.117 10 15 10a1 1 0 0 1 1 1m-4 .172a6.5 6.5 0 0 1-2 .737V12c0 .345.035.694.14 1.023c.283.884 1.086 1.422 1.86 1.848c.774-.426 1.577-.964 1.86-1.848c.105-.329.14-.678.14-1.023v-.091a6.5 6.5 0 0 1-2-.737");
}

.ub4z9ebsg {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M10 3c.265 0 .52.105.707.293L12.414 5H21a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Z");
}
</style><g class="cuyn6tgcc"><path class="ub4z9ebsg"/><path class="mxhhmw4ix"/></g>`,
		"fallback": "coolicons:folder-shield-bulk-sharp",
	});
}

export default Component;
