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

.v32sjkk_i {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M11.535 20H4V4h16v9M4 9h16M4 15h7.126M12 4v5m3 8h6");
}

.wdndt-f_q {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M20 13h-5a3.99 3.99 0 0 0-3.465 2v-1h-.409v1H11v5H4V4h16Z");
}
</style><g class="ft5dv1b6b"><path class="wdndt-f_q"/><path class="v32sjkk_i"/></g>`,
		"fallback": "coolicons:table-minus-corner-duotone-sharp",
	});
}

export default Component;
