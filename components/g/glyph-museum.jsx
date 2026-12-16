import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":48,"height":48};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.hequq2bkf {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M6.901 36.087h34.132v5.342H6.901zm20.903-18.274H20.13v3.816h1.399v14.458h4.706V21.629h1.569zm10.855 0h-7.675v3.816h1.4v14.458h4.706V21.629h1.569zm-21.709 0H9.275v3.816h1.4v14.458h4.706V21.629h1.569zm4.78-11.867L6.37 14.519c-1.582.883-.955 3.294.857 3.294h33.478c1.812 0 2.44-2.41.857-3.294L26.205 5.946a4.59 4.59 0 0 0-4.475 0");
}
</style><path class="hequq2bkf"/>`,
		"fallback": "arcticons:glyph-museum",
	});
}

export default Component;
