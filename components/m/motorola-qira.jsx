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
		"content": `<style>.ljf275u5w {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("m17.222 35.63l-.044-.22c-.536-2.648-1.596-5.89-1.893-6.405c-.297-.514-2.576-3.056-4.601-4.844a75 75 0 0 0-3.788-3.127a6 6 0 0 1 5.954-10.31s1.945.816 4.42 1.655m2.817.835c1.813.471 3.456.79 3.856.79c.594 0 3.932-.702 6.492-1.562a75 75 0 0 0 4.602-1.717a6 6 0 0 1 5.953 10.311s-1.634 1.241-3.563 2.928m-2.164 2.045c-1.336 1.353-2.46 2.646-2.662 2.996c-.297.514-1.357 3.757-1.892 6.404c-.535 2.648-.813 4.844-.813 4.844a6 6 0 0 1-8.732 4.564a6 6 0 0 1-3.174-4.564s-.082-.647-.242-1.662");
}

.xw_3l07ob {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M8.207 25.981c-.762.616-1.254.99-1.254.99a6 6 0 0 0 5.953 10.31s2.042-.856 4.602-1.716S23.406 34 24 34c.593 0 3.932.703 6.492 1.563l.174.058m2.854 1.033c.967.37 1.574.625 1.574.625a6 6 0 0 0 5.953-10.31s-1.764-1.34-3.79-3.128c-2.024-1.787-4.302-4.328-4.599-4.841c-.202-.35-.758-1.964-1.26-3.794m-.682-2.86a74 74 0 0 1-.763-4.595a6 6 0 0 0-8.732-4.564a6 6 0 0 0-3.174 4.564s-.277 2.197-.813 4.844s-1.595 5.89-1.892 6.404s-2.577 3.056-4.602 4.844l-.209.184");
}
</style><path class="xw_3l07ob"/><path class="ljf275u5w"/>`,
		"fallback": "arcticons:motorola-qira",
	});
}

export default Component;
