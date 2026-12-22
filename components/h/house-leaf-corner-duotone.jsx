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

.uy-l4imtb {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("m9.325 17.223l-.309 3.367l-.001.009C9 20.732 9 20.866 9 21H6a2 2 0 0 1-2-2v-8.092c0-.576.25-1.126.683-1.506l6-5.25a2.004 2.004 0 0 1 2.634 0l5.767 5.046l-.654.747c-1.015.02-2.024.162-3.005.421c-2.363.632-4.504 2.142-5.509 4.424a7 7 0 0 0-.589 2.406z");
}

.z5am7gbtq {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M9 21H6a2 2 0 0 1-2-2v-8.092c0-.577.249-1.126.683-1.506l6-5.25a2 2 0 0 1 2.634 0l5.767 5.046M14 20c3.5 2 6.5-.5 6-6m0 0c-5.5-.5-8 2.5-6 6m-1 1l3-3");
}
</style><g class="ft5dv1b6b"><path class="uy-l4imtb"/><path class="z5am7gbtq"/></g>`,
		"fallback": "coolicons:house-leaf-corner-duotone",
	});
}

export default Component;
