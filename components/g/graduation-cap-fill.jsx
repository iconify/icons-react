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
		"content": `<style>.wtvd0nb1m {
  fill: currentColor;
  d: path("m19 11.618l-2 1V16c0 .53-.211 1.023-.551 1.424c-1.78 2.103-7.118 2.103-8.898 0C7.211 17.023 7 16.53 7 16v-3.382l-3.447-1.724a.998.998 0 0 1 0-1.788l7.553-3.777a2 2 0 0 1 1.788 0l7.553 3.777c.337.168.55.51.553.887V15a1 1 0 0 1-2 0Zm-6.106 3.053a2 2 0 0 1-1.788 0L9 13.618V16c0 .048.049.099.078.133c.144.17.344.288.541.387c1.287.643 3.475.643 4.762 0c.197-.099.397-.217.541-.387c.029-.034.078-.085.078-.133v-2.382Z");
}
</style><path class="wtvd0nb1m"/>`,
		"fallback": "coolicons:graduation-cap-fill",
	});
}

export default Component;
