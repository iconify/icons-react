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

.hnt_jmbch {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M21 20H3l9-8Z");
}

.uq0h84bvi {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("m12 12l9 8H3ZM9 7a3 3 0 0 1 6 0c0 2.5-3 2.5-3 5");
}
</style><g class="ft5dv1b6b"><path class="hnt_jmbch"/><path class="uq0h84bvi"/></g>`,
		"fallback": "coolicons:hanger-duotone-sharp",
	});
}

export default Component;
