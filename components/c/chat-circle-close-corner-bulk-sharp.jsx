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
		"content": `<style>.a8mxe6ozu {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M3.196 21.981a1 1 0 0 1-1.177-1.177l.935-4.673a9.946 9.946 0 1 1 18.99-4.012a1 1 0 0 1-1.236.96A3 3 0 0 0 20 13h-3.981A2.993 2.993 0 0 0 13 16.019V20c0 .238.023.477.079.708a1 1 0 0 1-.96 1.236a9.95 9.95 0 0 1-4.25-.898Z");
}

.cuyn6tgcc {
  fill: currentColor;
}

.i_ijzcb_u {
  d: path("m18 16.586l1.293-1.293a.999.999 0 1 1 1.414 1.414L19.414 18l1.293 1.293a.999.999 0 1 1-1.414 1.414L18 19.414l-1.293 1.293a.999.999 0 1 1-1.414-1.414L16.586 18l-1.293-1.293a.999.999 0 1 1 1.414-1.414Z");
}
</style><g class="cuyn6tgcc"><path class="a8mxe6ozu"/><path class="i_ijzcb_u"/></g>`,
		"fallback": "coolicons:chat-circle-close-corner-bulk-sharp",
	});
}

export default Component;
