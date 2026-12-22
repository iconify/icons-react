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

.egnxo7sdr {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M7 20a6 6 0 0 1-.74-11.955C6.794 6.596 7.715 5.283 9 4.408a6.17 6.17 0 0 1 4.398-1.022c2.541.382 4.394 2.241 5.164 4.639c.307.96.438 1.969.438 2.975a1 1 0 0 1-.633.93l-2.657 1.049a1 1 0 0 1-.203.056A2.994 2.994 0 0 0 13 16.012V19a1 1 0 0 1-1 1Z");
}

.i_ijzcb_u {
  d: path("m18 16.586l1.293-1.293a.999.999 0 1 1 1.414 1.414L19.414 18l1.293 1.293a.999.999 0 1 1-1.414 1.414L18 19.414l-1.293 1.293a.999.999 0 1 1-1.414-1.414L16.586 18l-1.293-1.293a.999.999 0 1 1 1.414-1.414Z");
}
</style><g class="cuyn6tgcc"><path class="egnxo7sdr"/><path class="i_ijzcb_u"/></g>`,
		"fallback": "coolicons:cloud-close-corner-bulk-sharp",
	});
}

export default Component;
