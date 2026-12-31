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
		"content": `<style>.fdzxm6btw {
  fill: currentColor;
  d: path("m2.707 1.293l20 20a.999.999 0 1 1-1.414 1.414l-2.532-2.532A3 3 0 0 1 16 22H8a3 3 0 0 1-3-3v-1a3 3 0 0 1-3-3V9a3 3 0 0 1 2.611-2.975L1.293 2.707a.999.999 0 1 1 1.414-1.414M9 2h7a3 3 0 0 1 3 3v1a3 3 0 0 1 3 3v6a3 3 0 0 1-.761 1.997L10.243 6H17V5a1 1 0 0 0-1-1H9a1 1 0 0 1 0-2M7 18v1a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1v-.586L16.586 18Z");
}
</style><path class="fdzxm6btw"/>`,
		"fallback": "coolicons:printer-off-fill",
	});
}

export default Component;
