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

.m9t0-m_4h {
  d: path("M11.62 9h1.96l.439-2.196a1 1 0 0 1 1.962.392L15.62 9H16a1 1 0 0 1 0 2h-.78l-.4 2H16a1 1 0 0 1 0 2h-1.58l-.439 2.196a1 1 0 0 1-1.962-.392L12.38 15h-1.96l-.439 2.196a1 1 0 0 1-1.962-.392L8.38 15H8a1 1 0 0 1 0-2h.78l.4-2H8a1 1 0 0 1 0-2h1.58l.439-2.196a1.001 1.001 0 0 1 1.962.392Zm1.56 2h-1.96l-.4 2h1.96Z");
}

.yqxcxg4xa {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M2 7a5 5 0 0 1 5-5h10a5 5 0 0 1 5 5v10a5 5 0 0 1-1.464 3.536A5 5 0 0 1 17 22H7a5 5 0 0 1-5-5Z");
}
</style><g class="cuyn6tgcc"><path class="yqxcxg4xa"/><path class="m9t0-m_4h"/></g>`,
		"fallback": "coolicons:square-hash-bulk-round",
	});
}

export default Component;
