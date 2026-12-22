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
		"content": `<style>.ft5dv1b6b {
  fill: none;
}

.k--nzqbkv {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M11.245 20H4V4h16v7.245M20 20a2.828 2.828 0 1 1-4-4a2.828 2.828 0 0 1 4 4m0 0l2 2");
}

.sscxz_yud {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M20 11.245h-.956a6.836 6.836 0 0 0-7.799 7.798V20H4V4h16Z");
}
</style><g class="ft5dv1b6b"><path class="sscxz_yud"/><path class="k--nzqbkv"/></g>`,
		"fallback": "coolicons:note-search-corner-duotone-sharp",
	});
}

export default Component;
