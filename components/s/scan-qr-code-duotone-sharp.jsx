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
		"content": `<style>.f3qm41bgy {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M10 6v4H6V6Zm8 0v4h-4V6Zm-8 8v4H6v-4Z");
}

.ft5dv1b6b {
  fill: none;
}

.jcvrohbwx {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M3 7V3h4m10 0h4v4m0 10v4h-4M7 21H3v-4M6 6h4v4H6Zm8 0h4v4h-4Zm-8 8h4v4H6Zm8 0h.01M17 17h.01");
}
</style><g class="ft5dv1b6b"><path class="f3qm41bgy"/><path class="jcvrohbwx"/></g>`,
		"fallback": "coolicons:scan-qr-code-duotone-sharp",
	});
}

export default Component;
