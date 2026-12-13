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
		"content": `<style>.wlku6nblj {
  fill: currentColor;
  d: path("M19 12q0-1.575-.2-2.775t-.475-2.075L5 9.825v4.35l13.325 2.675q.275-.875.475-2.075T19 12m2 0q0 1.825-.312 3.638t-1.063 3.512L3 15.825v-7.65L19.625 4.85q.725 1.65 1.05 3.45T21 12M5 9.825v4.35z");
}
</style><path class="wlku6nblj"/>`,
		"fallback": "material-symbols:beam-mid-outline-sharp",
	});
}

export default Component;
