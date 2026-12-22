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
		"content": `<style>.aw2strc6a {
  fill: currentColor;
  d: path("M22 12a1 1 0 0 1-1 1h-.002q-.22-.002-.439.028l-.007.001a3 3 0 0 0-1.677.846l-1.293 1.293a1 1 0 0 1-1.175.177a3 3 0 0 0-1.027-.327a3.04 3.04 0 0 0-1.485.187l-1.141-.871l-.047-.041l-2-2a3.83 3.83 0 0 0-5.414 0L2 15.586V7a5 5 0 0 1 5-5h10a5 5 0 0 1 5 5ZM11.158 7.221a2 2 0 1 0 3.684 1.558a2 2 0 0 0-3.684-1.558m.392 8.709l.372.284q-.01.016.001.031a.95.95 0 0 1 .225.732c-.001.01.005.023.017.023a3.02 3.02 0 0 0 .71 3.125l.168.168A1 1 0 0 1 12.336 22H7a5.01 5.01 0 0 1-4.846-3.763a1 1 0 0 0 .139-.116l4.414-4.414a1.83 1.83 0 0 1 2.586 0l2 2q.12.12.257.223m4.157 1.363L17 18.586l3.293-3.293a.999.999 0 1 1 1.414 1.414l-4 4a1 1 0 0 1-1.414 0l-2-2a1 1 0 0 1 1.414-1.414");
}
</style><path class="aw2strc6a"/>`,
		"fallback": "coolicons:image-check-corner-fill-round",
	});
}

export default Component;
