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

.d6gw8bb6f {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M16 8h-1.465l-1.703 2.555A1 1 0 0 1 11 10V8H8a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1h8a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1M3 12a3 3 0 1 1 6 0a3 3 0 0 1-6 0m12 0a3 3 0 1 1 6 0a3 3 0 0 1-6 0M9 22H3a1 1 0 0 1-1-1c0-1.064.418-2.078 1.172-2.828A3.98 3.98 0 0 1 6 17c1.064 0 2.078.418 2.828 1.172A3.98 3.98 0 0 1 10 21a1 1 0 0 1-1 1m12 0h-6a1 1 0 0 1-1-1c0-1.064.418-2.078 1.172-2.828A3.98 3.98 0 0 1 18 17c1.064 0 2.078.418 2.828 1.172A3.98 3.98 0 0 1 22 21a1 1 0 0 1-1 1");
}

.rdkm4c01o {
  d: path("m14.535 8l-1.703 2.555A1 1 0 0 1 11 10V8H8a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1h8a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1ZM2.315 19.443a4 4 0 0 1 4.48-2.363A4 4 0 0 1 10 21a1 1 0 0 1-2 0a2 2 0 0 0-4 0a1 1 0 0 1-2 0a4 4 0 0 1 .315-1.557m12 0a4 4 0 0 1 4.48-2.363A4 4 0 0 1 22 21a1 1 0 0 1-2 0a2 2 0 0 0-4 0a1 1 0 0 1-2 0a4 4 0 0 1 .315-1.557");
}
</style><g class="cuyn6tgcc"><path class="d6gw8bb6f"/><path class="rdkm4c01o"/></g>`,
		"fallback": "coolicons:users-chat-bulk-sharp",
	});
}

export default Component;
