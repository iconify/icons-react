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
		"content": `<style>.cuyn6tgcc {
  fill: currentColor;
}

.ldmxtpb7v {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M16.019 13A2.993 2.993 0 0 0 13 16.019V20c-.002.252.028.507.09.751A1 1 0 0 1 12.121 22H9a5 5 0 0 1-5-5V9a5 5 0 0 1 5-5h6a5 5 0 0 1 5 5v3a1 1 0 0 1-1 1Z");
}

.x-kcm3m7q {
  d: path("M11 2h2a3 3 0 0 1 .001 6H11C9.343 8 8 6.658 8 5.002V5a3 3 0 0 1 3-3m7 14.586l1.293-1.293a.999.999 0 1 1 1.414 1.414L19.414 18l1.293 1.293a.999.999 0 1 1-1.414 1.414L18 19.414l-1.293 1.293a.999.999 0 1 1-1.414-1.414L16.586 18l-1.293-1.293a.999.999 0 1 1 1.414-1.414Z");
}
</style><g class="cuyn6tgcc"><path class="ldmxtpb7v"/><path class="x-kcm3m7q"/></g>`,
		"fallback": "coolicons:clipboard-close-corner-bulk-round",
	});
}

export default Component;
