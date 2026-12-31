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

.nfo915yfm {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M11.051 3.262a3 3 0 0 1 1.898 0l5.367 1.789A1 1 0 0 1 19 6a3.01 3.01 0 0 1 3 3v1a3.01 3.01 0 0 1-3 3c0 .239-.085.47-.241.651l-4.047 4.722a3.57 3.57 0 0 1-5.424 0l-4.047-4.722A1 1 0 0 1 5 13a3.01 3.01 0 0 1-3-3V9a3.01 3.01 0 0 1 3-3a1 1 0 0 1 .684-.949ZM4 9v1c0 .548.452.994 1 1V8a1.01 1.01 0 0 0-1 1m16 1V9a1.01 1.01 0 0 0-1-1v3a1.01 1.01 0 0 0 1-1");
}

.oney-qbda {
  d: path("M15 8a1 1 0 0 1 0 2H9a1 1 0 0 1 0-2Zm-1 4a1 1 0 0 1 0 2h-4a1 1 0 0 1 0-2Z");
}
</style><g class="cuyn6tgcc"><path class="nfo915yfm"/><path class="oney-qbda"/></g>`,
		"fallback": "coolicons:face-mask-bulk-sharp",
	});
}

export default Component;
