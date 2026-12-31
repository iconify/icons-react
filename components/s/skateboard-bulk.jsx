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

.votxuubgj {
  d: path("M6.051 9.832a1 1 0 0 0 .555.168h10.788a1 1 0 0 0 .555-.168l2.496-1.664a1 1 0 0 1 1.11 1.664l-2.496 1.664a2.94 2.94 0 0 1-1.665.504H6.606a2.94 2.94 0 0 1-1.665-.504L2.445 9.832a1 1 0 0 1 1.11-1.664Z");
}
</style><g class="cuyn6tgcc"><path class="ca2dxlk9a"/><path class="votxuubgj"/></g>`,
		"fallback": "coolicons:skateboard-bulk",
	});
}

export default Component;
