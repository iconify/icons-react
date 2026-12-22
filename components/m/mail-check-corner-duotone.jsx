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

.gd4332byn {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M11 19H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v5M4 6l4 4c.64.64 1.36 1 2 1h4c.64 0 1.36-.36 2-1l4-4m-5 12l2 2l4-4");
}

.owg6nzbdi {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("m18.168 13.168l-.812.812a1 1 0 0 1-1.036.237A4.007 4.007 0 0 0 11.122 19H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v5c-.191 0-.383 0-.571.036l-.019.003a4 4 0 0 0-2.242 1.129");
}
</style><g class="ft5dv1b6b"><path class="owg6nzbdi"/><path class="gd4332byn"/></g>`,
		"fallback": "coolicons:mail-check-corner-duotone",
	});
}

export default Component;
