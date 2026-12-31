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

.jo_5u8bpt {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M3 4c3 5 7 8.5 12 10c3 .8 6 1 6 3v3h-7c-2.5-2.5-5-7-11-7Zm0 9v7");
}

.n4hqyu_ho {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M3 4c2.795 4.656 6.711 8.411 12 10c3 .8 6 1 6 3v3h-7c-2.5-2.5-5-7-11-7Z");
}
</style><g class="ft5dv1b6b"><path class="n4hqyu_ho"/><path class="jo_5u8bpt"/></g>`,
		"fallback": "coolicons:high-heel-duotone-sharp",
	});
}

export default Component;
