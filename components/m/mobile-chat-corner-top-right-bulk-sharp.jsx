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

.kun77o0rw {
  d: path("m16.414 9l-2.707 2.707A1 1 0 0 1 12 11V3a1 1 0 0 1 1-1h8a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1Z");
}

.suetofbsa {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M3 22a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v8a3 3 0 0 0 3 3a1 1 0 0 1 1 1v6a1 1 0 0 1-1 1Z");
}
</style><g class="cuyn6tgcc"><path class="suetofbsa"/><path class="kun77o0rw"/></g>`,
		"fallback": "coolicons:mobile-chat-corner-top-right-bulk-sharp",
	});
}

export default Component;
