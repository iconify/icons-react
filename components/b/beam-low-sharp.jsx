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
		"content": `<style>.onmnlebrw {
  fill: currentColor;
  d: path("M4 15.344V8.637l15.877 1.01q.067.669.095 1.258Q20 11.495 20 12q0 .487-.028 1.076t-.095 1.259z");
}
</style><path class="onmnlebrw"/>`,
		"fallback": "material-symbols-light:beam-low-sharp",
	});
}

export default Component;
