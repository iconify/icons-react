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
		"content": `<style>.j8z5zd9ve {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("m35.3 29.103l-1.9 3.2H36l-1.9 3.2");
}

.ltx_3ib8m {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M10 24.673v9.73a3.3 3.3 0 0 0 6.6 0v-6.46c-3.345-.409-5.647-3.801-5.141-7.577c.497-3.715 3.53-6.429 6.831-6.113A7.3 7.3 0 1 0 10 24.673");
}

.sc7n8dapz {
  cx: 30.5px;
  cy: 21.103px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  rx: 4.3px;
  ry: 5.1px;
}

.v6ba57riw {
  cx: 17.5px;
  cy: 21.103px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  rx: 5.1px;
  ry: 4.3px;
}

.wj3qiptss {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("m13.9 29.103l-1.9 3.2h2.6l-1.9 3.2M38 24.673v9.73a3.3 3.3 0 0 1-6.6 0v-6.46c3.345-.409 5.647-3.801 5.141-7.577c-.497-3.715-3.53-6.429-6.831-6.113A7.3 7.3 0 1 1 38 24.673");
}
</style><path class="ltx_3ib8m"/><ellipse transform="rotate(-80 17.5 21.103)" class="v6ba57riw"/><path class="wj3qiptss"/><ellipse transform="rotate(-10 30.5 21.103)" class="sc7n8dapz"/><path class="j8z5zd9ve"/>`,
		"fallback": "arcticons:quickbuds",
	});
}

export default Component;
