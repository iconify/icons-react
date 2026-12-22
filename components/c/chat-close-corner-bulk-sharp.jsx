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

.i_ijzcb_u {
  d: path("m18 16.586l1.293-1.293a.999.999 0 1 1 1.414 1.414L19.414 18l1.293 1.293a.999.999 0 1 1-1.414 1.414L18 19.414l-1.293 1.293a.999.999 0 1 1-1.414-1.414L16.586 18l-1.293-1.293a.999.999 0 1 1 1.414-1.414Z");
}

.nledg7-im {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M20 13h-3.981A2.993 2.993 0 0 0 13 16.019V17a1 1 0 0 1-1 1H7.414l-3.707 3.707A1 1 0 0 1 2 21V3a1 1 0 0 1 1-1h18a1 1 0 0 1 1 1v9.121a1 1 0 0 1-1.249.969A3 3 0 0 0 20 13");
}
</style><g class="cuyn6tgcc"><path class="nledg7-im"/><path class="i_ijzcb_u"/></g>`,
		"fallback": "coolicons:chat-close-corner-bulk-sharp",
	});
}

export default Component;
