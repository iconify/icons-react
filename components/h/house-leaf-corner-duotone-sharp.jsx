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

.jjre1sbml {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M18.43 9.945c-1.015.02-2.024.162-3.005.421c-2.363.632-4.504 2.142-5.509 4.424a7 7 0 0 0-.589 2.406l-.002.027l-.309 3.367l-.001.009C9 20.732 9 20.866 9 21H4V10l8-7l7.083 6.198Z");
}

.x8-rrw0ey {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M9 21H4V10l8-7l7.084 6.198M14 20c3.5 2 6.5-.5 6-6m0 0c-5.5-.5-8 2.5-6 6m-1 1l3-3");
}
</style><g class="ft5dv1b6b"><path class="jjre1sbml"/><path class="x8-rrw0ey"/></g>`,
		"fallback": "coolicons:house-leaf-corner-duotone-sharp",
	});
}

export default Component;
