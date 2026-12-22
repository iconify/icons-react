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

.tepolx4ew {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M20 13h-5a4.001 4.001 0 0 0-3.465 6.011V20H4V4h16Z");
}

.yyvrzlblw {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M11.535 20H4V4h16v9m-5 4h6");
}
</style><g class="ft5dv1b6b"><path class="tepolx4ew"/><path class="yyvrzlblw"/></g>`,
		"fallback": "coolicons:note-minus-corner-duotone-sharp",
	});
}

export default Component;
