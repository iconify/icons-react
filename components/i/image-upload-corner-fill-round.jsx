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
		"content": `<style>.g-xmabqmz {
  fill: currentColor;
  d: path("M18.018 12h-.03a3 3 0 0 0-2.113.875l-1.713 1.713a.03.03 0 0 0-.032-.003a.9.9 0 0 1-.456.152a.9.9 0 0 1-.471-.092a.025.025 0 0 0-.031.008l-.418-.319l-.047-.041l-2-2a3.83 3.83 0 0 0-5.414 0L2 15.586V7a5 5 0 0 1 5-5h10a5 5 0 0 1 5 5v5.336a1.002 1.002 0 0 1-1.707.707l-.168-.168A2.97 2.97 0 0 0 18.018 12m-6.86-4.779a2 2 0 1 0 3.684 1.558a2 2 0 0 0-3.684-1.558m.392 8.709l.373.285a.024.024 0 0 0 .001.031a.95.95 0 0 1 .224.728c-.001.01.004.026.016.026h.001a3.01 3.01 0 0 0 .71 3.125l.168.168A1 1 0 0 1 12.336 22H7a5.01 5.01 0 0 1-4.846-3.763a1 1 0 0 0 .139-.116l4.414-4.414a1.83 1.83 0 0 1 2.586 0l2 2q.12.12.257.223m8.743 2.777L19 17.414V21a1 1 0 0 1-2 0v-3.586l-1.293 1.293a.999.999 0 1 1-1.414-1.414l3-3a1 1 0 0 1 1.414 0l3 3a.999.999 0 1 1-1.414 1.414");
}
</style><path class="g-xmabqmz"/>`,
		"fallback": "coolicons:image-upload-corner-fill-round",
	});
}

export default Component;
