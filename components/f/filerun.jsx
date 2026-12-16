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
		"content": `<style>.dhpo-_b6g {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("m29.2 19.903l-1.804 4.95H25.71c-1.796 0-3.785 1.463-4.446 3.259l-3.02 8.297h3.28l-8.98 6.091l-4.194-6.09h3.295l3.63-9.983c1.313-3.607 5.299-6.524 8.899-6.524zM34.601 5.5l5.856 6.106l-10.673 6.605l1.202-3.303h-8.275c-3.644 0-7.667 2.947-8.995 6.584l-1.21 3.317H7.542l1.81-4.973c2.324-6.368 9.382-11.534 15.765-11.534h8.282z");
}
</style><path class="dhpo-_b6g"/>`,
		"fallback": "arcticons:filerun",
	});
}

export default Component;
