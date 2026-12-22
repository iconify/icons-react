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
		"content": `<style>.uyn16nbva {
  fill: currentColor;
  d: path("m13.827 13.923l-.194.194a.03.03 0 0 0-.032-.003a.95.95 0 0 1-1.038 0a.03.03 0 0 0-.032.003l-3.824-3.824a1 1 0 0 0-1.414 0L2 15.586V3a1 1 0 0 1 1-1h18a1 1 0 0 1 1 1v8.336a1.002 1.002 0 0 1-1.707.707l-.168-.168a3.006 3.006 0 0 0-4.25 0ZM11 8a2 2 0 1 0 3.999.001A2 2 0 0 0 11 8m.259 7.673a.03.03 0 0 0-.003.032c.142.214.205.506.126.755c-.006.019-.02.048.003.062A3 3 0 0 0 11 18v3a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1v-2.676a1 1 0 0 0 .293-.203L8 12.414ZM13 21v-3c0-.265.105-.52.293-.707l4-4a1 1 0 0 1 1.414 0l3 3a1 1 0 0 1 0 1.414l-4 4A1 1 0 0 1 17 22h-3a1 1 0 0 1-1-1");
}
</style><path class="uyn16nbva"/>`,
		"fallback": "coolicons:image-edit-corner-fill-sharp",
	});
}

export default Component;
