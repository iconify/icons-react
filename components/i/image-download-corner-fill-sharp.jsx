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
		"content": `<style>.wxgg7ob5i {
  fill: currentColor;
  d: path("M18 12h-.018c-.79 0-1.548.314-2.106.874l-1.743 1.743a.03.03 0 0 0-.032-.003a.95.95 0 0 1-1.038 0a.03.03 0 0 0-.032.003l-4.324-4.324a1 1 0 0 0-1.414 0L2 15.586V3a1 1 0 0 1 1-1h18a1 1 0 0 1 1 1v9.336a1.002 1.002 0 0 1-1.707.707l-.168-.168A3 3 0 0 0 18 12m-6.842-4.779a2 2 0 1 0 3.684 1.558a2 2 0 0 0-3.684-1.558M8 12.414l3.981 3.981a.024.024 0 0 0-.002.029a.96.96 0 0 1 .149.609a.03.03 0 0 0 .017.026a3.01 3.01 0 0 0 .73 3.066l.168.168A1 1 0 0 1 12.336 22H3a1 1 0 0 1-1-1v-2.676a1 1 0 0 0 .293-.203Zm9.293 9.293l-3-3a1 1 0 0 1 1.414-1.414L17 18.586V15a1 1 0 0 1 2 0v3.586l1.293-1.293a.999.999 0 1 1 1.414 1.414l-3 3a1 1 0 0 1-1.414 0");
}
</style><path class="wxgg7ob5i"/>`,
		"fallback": "coolicons:image-download-corner-fill-sharp",
	});
}

export default Component;
