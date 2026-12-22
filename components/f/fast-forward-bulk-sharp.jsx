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

.i-q7qlbwq {
  d: path("M3.486 6.126L11 10.3V7a1 1 0 0 1 1.486-.874l9 5a1 1 0 0 1 0 1.748l-9 5A1 1 0 0 1 11 17v-3.3l-7.514 4.174A1 1 0 0 1 2 17V7a1 1 0 0 1 1.486-.874M4 8.7v6.6L9.941 12Zm9 6.6l5.941-3.3L13 8.7Z");
}

.jda58egxx {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M3.486 6.126L11 10.3V7a1 1 0 0 1 1.486-.874l9 5a1 1 0 0 1 0 1.748l-9 5A1 1 0 0 1 11 17v-3.3l-7.514 4.174A1 1 0 0 1 2 17V7a1 1 0 0 1 1.486-.874");
}
</style><g class="cuyn6tgcc"><path class="jda58egxx"/><path class="i-q7qlbwq"/></g>`,
		"fallback": "coolicons:fast-forward-bulk-sharp",
	});
}

export default Component;
