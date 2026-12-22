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
		"content": `<style>.ffujcfbzy {
  fill: currentColor;
  d: path("M12.414 5H17a5 5 0 0 1 5 5v.577a1 1 0 0 1-1.374.927a7.01 7.01 0 0 0-7.243 1.228a7.01 7.01 0 0 0-2.168 7.019A1 1 0 0 1 10.247 21H7a5 5 0 0 1-5-5V6a3 3 0 0 1 3-3h5c.265 0 .52.105.707.293ZM13 18a5 5 0 1 1 10.001.001A5 5 0 0 1 13 18m2 0a3 3 0 1 0 6 0a3 3 0 0 0-6 0m4-1a1 1 0 0 1 0 2h-1a1 1 0 0 1-1-1v-1a1 1 0 0 1 2 0");
}
</style><path class="ffujcfbzy"/>`,
		"fallback": "coolicons:folder-clock-corner-fill-round",
	});
}

export default Component;
