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
		"content": `<style>.w-0yfi8gf {
  fill: currentColor;
  d: path("M19 12q0-1.702-.34-3.404q-.339-1.702-.893-2.877q-.134-.269-.413-.375t-.567-.01L5.404 9.373q-.192.077-.298.221T5 9.95v4.08q0 .212.106.357t.298.22l11.383 4.059q.288.096.567-.01t.413-.375q.554-1.194.894-2.896T19 12m.655 3.572q-.346 1.701-.955 3.015q-.329.696-1.065.945q-.737.249-1.483-.018L5.075 15.54q-.485-.181-.78-.588T4 14.031V9.95q0-.515.295-.922q.296-.407.78-.587l11.077-3.955q.727-.267 1.46-.015q.734.252 1.107.942q.61 1.314.946 3.015Q20 10.128 20 12t-.345 3.572M5 9.373v-.792v6.027z");
}
</style><path class="w-0yfi8gf"/>`,
		"fallback": "material-symbols-light:beam-high-outline-rounded",
	});
}

export default Component;
