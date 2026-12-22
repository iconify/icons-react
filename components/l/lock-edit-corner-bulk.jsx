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

.f9-zt-6ty {
  d: path("M7 9V7a5 5 0 0 1 10 0v2a1 1 0 0 1-2 0V7a3 3 0 1 0-6 0v2a1 1 0 0 1-2 0m6 9c0-.265.105-.52.293-.707L16.586 14a2 2 0 0 1 2.828 0L21 15.586a2 2 0 0 1 0 2.828l-3.293 3.293A1 1 0 0 1 17 22h-3a1 1 0 0 1-1-1Z");
}

.tw84vubpk {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M6 8h10.02a.998.998 0 0 1 .979 1.206l-.369 1.755c-.051.241-.19.456-.389.601q-.195.143-.366.313l-4 4A3 3 0 0 0 11 18v3a1 1 0 0 1-1 1H6a3 3 0 0 1-3-3v-8a3 3 0 0 1 3-3");
}
</style><g class="cuyn6tgcc"><path class="tw84vubpk"/><path class="f9-zt-6ty"/></g>`,
		"fallback": "coolicons:lock-edit-corner-bulk",
	});
}

export default Component;
