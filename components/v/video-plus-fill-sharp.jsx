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
		"content": `<style>.aaaczsw_f {
  fill: currentColor;
  d: path("M2 6a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v2.382l4.553-2.276A1 1 0 0 1 22 7v10a1 1 0 0 1-1.447.894L16 15.618V18a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1Zm8 5V9a1 1 0 0 0-2 0v2H6a1 1 0 0 0 0 2h2v2a1 1 0 0 0 2 0v-2h2a1 1 0 0 0 0-2Zm6-.382v2.764l4 2V8.618Z");
}
</style><path class="aaaczsw_f"/>`,
		"fallback": "coolicons:video-plus-fill-sharp",
	});
}

export default Component;
