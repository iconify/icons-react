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
		"content": `<style>.e7c17vjcy {
  fill: currentColor;
  d: path("M3 16.075v-8.15L20.8 9.05q.125.9.163 1.663T21 12t-.038 1.288t-.162 1.662z");
}
</style><path class="e7c17vjcy"/>`,
		"fallback": "material-symbols:beam-low-sharp",
	});
}

export default Component;
