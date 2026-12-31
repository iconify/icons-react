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
		"content": `<style>.pinu86b-o {
  fill: currentColor;
  d: path("m2.707 1.293l20 20a.999.999 0 1 1-1.414 1.414l-2.784-2.784A4 4 0 0 1 15 22H9a4 4 0 0 1-3.998-4.125A4.006 4.006 0 0 1 2 14v-3a4.99 4.99 0 0 1 3.001-4.584L1.293 2.707a.999.999 0 1 1 1.414-1.414M10 2h4a5.004 5.004 0 0 1 4.965 4.401A4.99 4.99 0 0 1 22 11v3a3.98 3.98 0 0 1-1.053 2.705L10.243 6h6.587A3.01 3.01 0 0 0 14 4h-4q-.342 0-.675.076a1.002 1.002 0 0 1-1.21-1.141a1 1 0 0 1 .763-.808A5 5 0 0 1 10 2M7 18a2 2 0 0 0 2 2h6c.959 0 1.783-.68 1.965-1.621L16.586 18Z");
}
</style><path class="pinu86b-o"/>`,
		"fallback": "coolicons:printer-off-fill-round",
	});
}

export default Component;
