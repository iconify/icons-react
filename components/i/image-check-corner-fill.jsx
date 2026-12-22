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
		"content": `<style>.nlbne88ug {
  fill: currentColor;
  d: path("M22 12a1 1 0 0 1-1 1h-.002q-.22-.002-.439.028l-.007.001a3 3 0 0 0-1.677.846l-1.293 1.293a1 1 0 0 1-1.175.177a3 3 0 0 0-1.027-.327a3.04 3.04 0 0 0-1.485.187l-1.141-.871l-.047-.041l-3-3a2.415 2.415 0 0 0-3.414 0L2 15.586V5a3 3 0 0 1 3-3h14a3 3 0 0 1 3 3ZM11.158 7.221a2 2 0 1 0 3.684 1.558a2 2 0 0 0-3.684-1.558m.392 8.709l.372.284q-.01.016.001.031a.95.95 0 0 1 .225.732c-.001.01.005.023.017.023a3.02 3.02 0 0 0 .71 3.125l.168.168A1 1 0 0 1 12.336 22H5a3 3 0 0 1-3-3v-.676a1 1 0 0 0 .293-.203l5.414-5.414a.415.415 0 0 1 .586 0l3 3q.12.12.257.223m4.157 1.363L17 18.586l3.293-3.293a.999.999 0 1 1 1.414 1.414l-4 4a1 1 0 0 1-1.414 0l-2-2a1 1 0 0 1 1.414-1.414");
}
</style><path class="nlbne88ug"/>`,
		"fallback": "coolicons:image-check-corner-fill",
	});
}

export default Component;
