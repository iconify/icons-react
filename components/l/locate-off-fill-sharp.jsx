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
		"content": `<style>.iwfwkqbvm {
  fill: currentColor;
  d: path("m2.707 1.293l20 20a.999.999 0 1 1-1.414 1.414l-4.387-4.386A8 8 0 0 1 13 19.939V21a1 1 0 0 1-2 0v-1.061A8.015 8.015 0 0 1 4.061 13H3a1 1 0 0 1 0-2h1.061a8 8 0 0 1 1.618-3.906L1.293 2.707a.999.999 0 1 1 1.414-1.414m15.091 12.262L8.876 4.633A8 8 0 0 1 11 4.061V3a1 1 0 0 1 2 0v1.061A8.015 8.015 0 0 1 19.939 11H21a1 1 0 0 1 0 2h-1.061a8 8 0 0 1-.572 2.124Z");
}
</style><path class="iwfwkqbvm"/>`,
		"fallback": "coolicons:locate-off-fill-sharp",
	});
}

export default Component;
