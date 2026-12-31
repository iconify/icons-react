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
		"content": `<style>.uz_a0cc6n {
  fill: currentColor;
  d: path("m2.707 1.293l20 20a.999.999 0 1 1-1.414 1.414L19 20.414V21a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-3H3a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h1.586L1.293 2.707a.999.999 0 1 1 1.414-1.414M9 2h9a1 1 0 0 1 1 1v3h2a1 1 0 0 1 1 1v10c0 .206-.064.407-.182.575L10.243 6H17V4H9a1 1 0 0 1 0-2M7 18v2h10v-1.586L16.586 18Z");
}
</style><path class="uz_a0cc6n"/>`,
		"fallback": "coolicons:printer-off-fill-sharp",
	});
}

export default Component;
