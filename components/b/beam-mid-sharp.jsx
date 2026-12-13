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
		"content": `<style>.i7xo95b6a {
  fill: currentColor;
  d: path("M21 12q0 1.825-.312 3.638t-1.063 3.512L3 15.825v-7.65L19.625 4.85q.725 1.65 1.05 3.45T21 12");
}
</style><path class="i7xo95b6a"/>`,
		"fallback": "material-symbols:beam-mid-sharp",
	});
}

export default Component;
