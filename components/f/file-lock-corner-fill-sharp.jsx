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
		"content": `<style>.ei6vc2bnc {
  fill: currentColor;
  d: path("M12 17v4a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1h8c.265 0 .52.105.707.293l6 6A1 1 0 0 1 20 9v1.077a1 1 0 0 1-1.167.986a5 5 0 0 0-1.768.018a5 5 0 0 0-3.789 3.263a1 1 0 0 1-.278.415A3 3 0 0 0 12 17m1-13v4h4Zm9 13v4a1 1 0 0 1-1 1h-6a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1a3 3 0 1 1 6 0a1 1 0 0 1 1 1m-3-1a1 1 0 0 0-2 0Zm-3 2v2h4v-2Z");
}
</style><path class="ei6vc2bnc"/>`,
		"fallback": "coolicons:file-lock-corner-fill-sharp",
	});
}

export default Component;
