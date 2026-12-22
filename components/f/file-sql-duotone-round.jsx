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

.hqvtffbiw {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("m13 3l.034.034q-.01-.01-.022-.004a.02.02 0 0 0-.012.018V7a2 2 0 0 0 2 2h3.952a.02.02 0 0 0 .018-.012q.006-.012-.004-.022L19 9v2H5V7a4 4 0 0 1 4-4Z");
}

.lyjexgbjv {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M5 11V7a4 4 0 0 1 4-4h4m6 6v2m-6-8l6 6m-6-6v4a2 2 0 0 0 2 2h4M7 15H5c-2.667 0-2.667 3 0 3s2.667 3 0 3H3m7-4c0-1.1.9-2 2-2s2 .9 2 2v1c0 1.1-.9 2-2 2s-2-.9-2-2Zm2 2l2 2m3-6v6h4");
}
</style><g class="ft5dv1b6b"><path class="hqvtffbiw"/><path class="lyjexgbjv"/></g>`,
		"fallback": "coolicons:file-sql-duotone-round",
	});
}

export default Component;
