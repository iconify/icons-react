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
		"content": `<style>.ca2dxlk9a {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M5.236 12.832a3 3 0 1 1 5.527 2.338a3 3 0 0 1-5.527-2.338m8 0a3 3 0 1 1 5.527 2.338a3 3 0 0 1-5.527-2.338m-5.943 1.875a.999.999 0 1 0 1.414-1.414a.999.999 0 1 0-1.414 1.414m8 0a.999.999 0 1 0 1.414-1.414a.999.999 0 1 0-1.414 1.414");
}

.cuyn6tgcc {
  fill: currentColor;
}

.y8bkypb-p {
  d: path("M5.547 9.496A2.94 2.94 0 0 0 7.211 10h9.578a2.94 2.94 0 0 0 1.664-.504l1.992-1.328a1 1 0 0 1 1.11 1.664l-1.993 1.328a5 5 0 0 1-2.773.84H7.211a5 5 0 0 1-2.773-.84L2.445 9.832a1 1 0 0 1 1.11-1.664Z");
}
</style><g class="cuyn6tgcc"><path class="ca2dxlk9a"/><path class="y8bkypb-p"/></g>`,
		"fallback": "coolicons:skateboard-bulk-round",
	});
}

export default Component;
