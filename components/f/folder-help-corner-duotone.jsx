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

.qs4t_4b6u {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M19 6a2 2 0 0 1 2 2v2.343h-.982a6.01 6.01 0 0 0-7.55 3.32A5.8 5.8 0 0 0 12 15.936c-.015.53.081 1.058.281 1.549l.001.002l.611 1.529V20H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h5l2 2Z");
}

.rm4pysbpn {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M12.893 20H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h5l2 2h7a2 2 0 0 1 2 2v2.343M16 16a2 2 0 1 1 2 2m0 3h.01");
}
</style><g class="ft5dv1b6b"><path class="qs4t_4b6u"/><path class="rm4pysbpn"/></g>`,
		"fallback": "coolicons:folder-help-corner-duotone",
	});
}

export default Component;
