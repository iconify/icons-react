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
		"content": `<style>.vtoujsbsu {
  fill: currentColor;
  d: path("m13.827 13.923l-.194.194a.03.03 0 0 0-.032-.003a.95.95 0 0 1-1.038 0a.03.03 0 0 0-.032.003l-2.824-2.824a2.415 2.415 0 0 0-3.414 0L2 15.586V5a3 3 0 0 1 3-3h14a3 3 0 0 1 3 3v6.336a1.002 1.002 0 0 1-1.707.707l-.168-.168a3.006 3.006 0 0 0-4.25 0ZM11 8a2 2 0 1 0 3.999.001A2 2 0 0 0 11 8m.259 7.673a.03.03 0 0 0-.003.032c.142.214.205.506.126.755c-.006.019-.02.048.003.062A3 3 0 0 0 11 18v3a1 1 0 0 1-1 1H5a3 3 0 0 1-3-3v-.676a1 1 0 0 0 .293-.203l5.414-5.414a.415.415 0 0 1 .586 0ZM13 21v-3c0-.265.105-.52.293-.707L16.586 14a2 2 0 0 1 2.828 0L21 15.586a2 2 0 0 1 0 2.828l-3.293 3.293A1 1 0 0 1 17 22h-3a1 1 0 0 1-1-1");
}
</style><path class="vtoujsbsu"/>`,
		"fallback": "coolicons:image-edit-corner-fill",
	});
}

export default Component;
