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
		"content": `<style>.ck7wl9ytc {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M19 2a3 3 0 0 1 3 3v5c0 6.627-5.373 12-12 12H5a3 3 0 0 1-3-3v-5C2 7.373 7.373 2 14 2Z");
}

.cuyn6tgcc {
  fill: currentColor;
}

.lfvgp9kmx {
  d: path("m14.707 2.293l7 7a.999.999 0 1 1-1.414 1.414l-7-7a.999.999 0 1 1 1.414-1.414m-6.414 12l.793-.793l-.793-.793a.999.999 0 1 1 1.414-1.414l.793.793l1.586-1.586l-.793-.793a.999.999 0 1 1 1.414-1.414l.793.793l.793-.793a.999.999 0 1 1 1.414 1.414l-.793.793l.793.793a.999.999 0 1 1-1.414 1.414l-.793-.793l-1.586 1.586l.793.793a.999.999 0 1 1-1.414 1.414l-.793-.793l-.793.793a.999.999 0 1 1-1.414-1.414m-4.586-1l7 7a.999.999 0 1 1-1.414 1.414l-7-7a.999.999 0 1 1 1.414-1.414");
}
</style><g class="cuyn6tgcc"><path class="ck7wl9ytc"/><path class="lfvgp9kmx"/></g>`,
		"fallback": "coolicons:american-football-bulk",
	});
}

export default Component;
