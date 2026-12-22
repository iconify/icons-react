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

.o93wy5byn {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M12 7H5c-.458 0-.591-.626-.172-.812l5.547-2.466a4 4 0 0 1 3.25 0l5.547 2.466c.42.186.286.812-.172.812zM3 21h18M6 11v6m4-6v6m4-6v6m4-6v6");
}

.ver-ej6pg {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M12 7H5a.424.424 0 0 1-.172-.812l5.547-2.466a4 4 0 0 1 3.25 0l5.547 2.466A.423.423 0 0 1 19 7Z");
}
</style><g class="ft5dv1b6b"><path class="ver-ej6pg"/><path class="o93wy5byn"/></g>`,
		"fallback": "coolicons:bank-duotone-round",
	});
}

export default Component;
