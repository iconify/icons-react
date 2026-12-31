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

.pgk59utvq {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("m14.718 11.106l2.012 4.025a2.997 2.997 0 0 1-1.342 4.025L10.38 21.66a3 3 0 0 1-4.025-1.341l-4.025-8.05a2.997 2.997 0 0 1 1.342-4.025L8.68 5.74a3 3 0 0 1 4.025 1.341Z");
}

.x98gurb5x {
  d: path("M16.2 8h-.003a3 3 0 1 1 0-6a3 3 0 0 1 .003 6m4.79-4a1 1 0 0 1 0-2H21a1 1 0 0 1 0 2ZM15.2 5v.002a1 1 0 0 0 2-.002v-.001a1 1 0 0 0-1-.999h-.001a1 1 0 0 0-.999.994Zm3.532 3.38h.002a2.851 2.851 0 1 1 .837 5.64a2.851 2.851 0 0 1-.839-5.64m-10.499.937a2 2 0 0 1 2.683.895l2.236 4.472a2 2 0 0 1-.894 2.683l-.714.358h-.002v.001l-.715.357a2 2 0 0 1-2.683-.895l-2.236-4.472a2 2 0 0 1 .894-2.683l.715-.358h.001v-.001ZM20 11.2v-.002a.85.85 0 0 0-.85-.848h-.001a.85.85 0 1 0 .851.85m-9.352 4.737l.716-.358l-2.236-4.473l-.001.001l-.715.356l-.716.358l2.236 4.473l.001-.001Z");
}
</style><g class="cuyn6tgcc"><path class="pgk59utvq"/><path class="x98gurb5x"/></g>`,
		"fallback": "coolicons:soap-bulk-sharp",
	});
}

export default Component;
