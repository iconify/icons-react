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
		"content": `<style>.la-439c0y {
  fill: currentColor;
  d: path("M19.655 15.572q-.346 1.701-.955 3.015q-.329.696-1.065.945q-.737.249-1.483-.018L5.075 15.54q-.485-.181-.78-.588T4 14.031V9.95q0-.515.295-.922q.296-.407.78-.587l11.077-3.955q.727-.267 1.46-.015q.734.252 1.107.942q.61 1.314.946 3.015Q20 10.128 20 12t-.345 3.572");
}
</style><path class="la-439c0y"/>`,
		"fallback": "material-symbols-light:beam-high-rounded",
	});
}

export default Component;
