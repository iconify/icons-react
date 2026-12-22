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
		"content": `<style>.fatrc5bux {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M12 6c-1.005.002-2.998 1.995-3 3c-.002-1.005-1.995-2.998-3-3c1.005-.002 2.998-1.995 3-3c.002 1.005 1.995 2.998 3 3M3 21V11h12l-1.892 2.227l-.032.035c-.697.737-1.076 1.746-1.076 2.757V20c-.002.336.038.674.12 1Z");
}

.ft5dv1b6b {
  fill: none;
}

.smsenbfgw {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M12 21H3V11h12m-6 0V9m-2 6v2m4-2v2M9 3c0 1 2 3 3 3c-1 0-3 2-3 3c0-1-2-3-3-3c1 0 3-2 3-3m7 13l4 4m0-4l-4 4");
}
</style><g class="ft5dv1b6b"><path class="fatrc5bux"/><path class="smsenbfgw"/></g>`,
		"fallback": "coolicons:agent-close-corner-duotone-sharp",
	});
}

export default Component;
