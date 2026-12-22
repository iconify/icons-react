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

.pug--4vag {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M11.127 20H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v5.127M4 9h16M4 15h7.535M12 4v5m3 9h6m-3-3v6");
}

.shn1albap {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M12.344 15H11v5H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v5h-1.762a4.005 4.005 0 0 0-4.004 2.635a1 1 0 0 1-.599.599c-.476.17-.914.43-1.291.766");
}
</style><g class="ft5dv1b6b"><path class="shn1albap"/><path class="pug--4vag"/></g>`,
		"fallback": "coolicons:table-plus-corner-duotone",
	});
}

export default Component;
