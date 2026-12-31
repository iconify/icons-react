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
		"content": `<style>.trw2dgudw {
  fill: currentColor;
  d: path("M20.618 7H3.382l1.724-3.447A1 1 0 0 1 6 3h12c.379 0 .725.214.894.553ZM3 9h18v3.122a1 1 0 0 1-.75.968a2.96 2.96 0 0 0-1.375.785l-1.293 1.293a1 1 0 0 1-1.175.177a3.005 3.005 0 0 0-4.01 4.156A1 1 0 0 1 11.53 21H4a1 1 0 0 1-1-1Zm12.707 8.293L17 18.586l3.293-3.293a.999.999 0 1 1 1.414 1.414l-4 4a1 1 0 0 1-1.414 0l-2-2a1 1 0 0 1 1.414-1.414");
}
</style><path class="trw2dgudw"/>`,
		"fallback": "coolicons:package-check-corner-fill-sharp",
	});
}

export default Component;
