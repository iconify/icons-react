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

.j3zt7r8ms {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M3 7h11a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1");
}

.p57xbibmh {
  d: path("M21.196 4.177a1 1 0 0 1 .785 1.176l-2.55 12.748a.999.999 0 1 1-1.961-.392l2.353-11.767l-9.806-1.961a1.001 1.001 0 0 1 .393-1.962Z");
}
</style><g class="cuyn6tgcc"><path class="j3zt7r8ms"/><path class="p57xbibmh"/></g>`,
		"fallback": "coolicons:cards-bulk-sharp",
	});
}

export default Component;
