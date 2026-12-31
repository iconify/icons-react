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
		"content": `<style>.igmg557_v {
  fill: currentColor;
  d: path("m4.707 1.293l16 16a.999.999 0 1 1-1.414 1.414l-1.894-1.894c-1.26.138-2.523-.018-3.75-.313c-.652-.157-1.295-.35-1.936-.542c-1.175-.353-2.367-.716-3.597-.804a6.85 6.85 0 0 0-3.116.49V21a1 1 0 0 1-2 0V4c0-.379.214-.725.553-.894l.093-.046l-.353-.353a.999.999 0 1 1 1.414-1.414m6.279 3.451L8.414 2.171c1.325.116 2.605.491 3.873.871c1.175.353 2.367.716 3.597.804a7 7 0 0 0 1.77-.091a7.2 7.2 0 0 0 1.899-.649A1 1 0 0 1 21 4v10.757Z");
}
</style><path class="igmg557_v"/>`,
		"fallback": "coolicons:flag-off-fill-round",
	});
}

export default Component;
