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

.w4u8ng62w {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M9 21H8a4 4 0 0 1-4-4v-5.185a4 4 0 0 1 1.366-3.01l4-3.5a4 4 0 0 1 5.268 0l4 3.5q.277.242.502.527M14 20c3.5 2 6.5-.5 6-6m0 0c-5.5-.5-8 2.5-6 6m-1 1l3-3");
}

.wb1vcabay {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("m9.325 17.223l-.309 3.367l-.001.009C9 20.732 9 20.866 9 21H8a4 4 0 0 1-4-4v-5.185a4 4 0 0 1 1.366-3.01l4-3.5a4 4 0 0 1 5.268 0l4 3.5q.275.24.502.527l-.777.615c-.991.025-1.976.165-2.934.419c-2.363.632-4.504 2.142-5.509 4.424a7 7 0 0 0-.589 2.406z");
}
</style><g class="ft5dv1b6b"><path class="wb1vcabay"/><path class="w4u8ng62w"/></g>`,
		"fallback": "coolicons:house-leaf-corner-duotone-round",
	});
}

export default Component;
