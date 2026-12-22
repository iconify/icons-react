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

.i8_q30bes {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M3 20h18M3 20V8a4 4 0 0 1 4-4h2a4 4 0 0 1 4 4v12M7 8h2m-2 4h2m-1 4v4m9-9v3a2 2 0 1 0 4 0v-3a2 2 0 1 0-4 0m2 5v4");
}

.pgnay3bcd {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M13 20H3V8a4 4 0 0 1 4-4h2a4 4 0 0 1 4 4Zm4-9a2 2 0 1 1 4 0v3a2 2 0 1 1-4 0Z");
}
</style><g class="ft5dv1b6b"><path class="pgnay3bcd"/><path class="i8_q30bes"/></g>`,
		"fallback": "coolicons:building-tree-duotone-round",
	});
}

export default Component;
