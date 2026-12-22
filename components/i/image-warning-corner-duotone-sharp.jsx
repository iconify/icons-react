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

.ldql-0bbi {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M14 21H3V3h18v8.535M3 16l5-5l5 5l.294-.294M12 8a1 1 0 1 0 2 0a1 1 0 0 0-2 0m6 7v3m0 3h.01");
}

.u2_v8-bnm {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M21 11.535h-1A4 4 0 0 0 14 15v6H3V3h18Z");
}
</style><g class="ft5dv1b6b"><path class="u2_v8-bnm"/><path class="ldql-0bbi"/></g>`,
		"fallback": "coolicons:image-warning-corner-duotone-sharp",
	});
}

export default Component;
