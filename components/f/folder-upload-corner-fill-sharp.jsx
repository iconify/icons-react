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
		"content": `<style>.ucq7bsbfj {
  fill: currentColor;
  d: path("M18.018 12h-.03a3 3 0 0 0-2.113.875l-3 3a3.01 3.01 0 0 0-.479 3.626A1 1 0 0 1 11.529 21H3a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h7c.265 0 .52.105.707.293L12.414 5H21a1 1 0 0 1 1 1v6.336a1.002 1.002 0 0 1-1.707.707l-.168-.168A2.97 2.97 0 0 0 18.018 12m2.275 6.707L19 17.414V21a1 1 0 0 1-2 0v-3.586l-1.293 1.293a.999.999 0 1 1-1.414-1.414l3-3a1 1 0 0 1 1.414 0l3 3a.999.999 0 1 1-1.414 1.414");
}
</style><path class="ucq7bsbfj"/>`,
		"fallback": "coolicons:folder-upload-corner-fill-sharp",
	});
}

export default Component;
