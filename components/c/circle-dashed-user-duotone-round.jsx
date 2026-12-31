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

.o24oj6c9l {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M20.89 10.592a9 9 0 0 1 0 2.816m-1.61 3.882a9 9 0 0 1-1.99 1.991m-3.883 1.608a9 9 0 0 1-2.816 0M6.71 19.281a9 9 0 0 1-1.991-1.99M3.11 13.407a9 9 0 0 1 0-2.816M4.719 6.71a9 9 0 0 1 1.99-1.991m3.883-1.608a9 9 0 0 1 2.816 0m3.882 1.608a9 9 0 0 1 1.991 1.99M9 10a3 3 0 1 0 6 0a3 3 0 0 0-6 0m-2.29 9.281a7.275 7.275 0 0 1 10.58 0");
}

.rmq7g0bcf {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M9 10a3 3 0 1 1 6 0a3 3 0 0 1-6 0m-2.29 9.281a7.274 7.274 0 0 1 10.58 0a9 9 0 0 1-10.58 0");
}
</style><g class="ft5dv1b6b"><path class="rmq7g0bcf"/><path class="o24oj6c9l"/></g>`,
		"fallback": "coolicons:circle-dashed-user-duotone-round",
	});
}

export default Component;
