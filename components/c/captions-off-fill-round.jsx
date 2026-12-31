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
		"content": `<style>.a0pgkul4w {
  fill: currentColor;
  d: path("m2.707 1.293l20 20a.999.999 0 1 1-1.414 1.414l-2.903-2.902c-.452.13-.92.196-1.39.195H7a5 5 0 0 1-5-5V9a4.98 4.98 0 0 1 1.769-3.817L1.293 2.707a.999.999 0 1 1 1.414-1.414m18.768 15.94L8.243 4H17a5 5 0 0 1 5 5v6a5 5 0 0 1-.525 2.233M7 9a1 1 0 0 0 0 2h2.586l-2-2Zm0 4a1 1 0 0 0 0 2h2a1 1 0 0 0 0-2Z");
}
</style><path class="a0pgkul4w"/>`,
		"fallback": "coolicons:captions-off-fill-round",
	});
}

export default Component;
