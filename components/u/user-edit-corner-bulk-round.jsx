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

.cy5s-1bnx {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M4 7a5 5 0 1 1 10.001.001A5 5 0 0 1 4 7m7 11v3a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1a6.9 6.9 0 0 1 .782-3.216a6.9 6.9 0 0 1 2.173-2.497a6.9 6.9 0 0 1 3.083-1.219a6.9 6.9 0 0 1 3.295.332a1 1 0 0 1 .417 1.605A3 3 0 0 0 11 18");
}

.u09c7tzcc {
  d: path("M13 18c0-.265.105-.52.293-.707L16.586 14a2 2 0 0 1 2.828 0L21 15.586a2 2 0 0 1 0 2.828l-3.293 3.293A1 1 0 0 1 17 22h-3a1 1 0 0 1-1-1Zm-10.45.275a7.03 7.03 0 0 1 3.725-3.725A6.9 6.9 0 0 1 9 14a7 7 0 0 1 1.995.288a1.001 1.001 0 0 1-.57 1.918A5 5 0 0 0 9 16c-1.332 0-2.597.52-3.536 1.464A4.97 4.97 0 0 0 4 21a1 1 0 0 1-2 0a6.9 6.9 0 0 1 .55-2.725");
}
</style><g class="cuyn6tgcc"><path class="cy5s-1bnx"/><path class="u09c7tzcc"/></g>`,
		"fallback": "coolicons:user-edit-corner-bulk-round",
	});
}

export default Component;
