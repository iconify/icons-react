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
		"content": `<style>.fk2jehbqx {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M10.858 14.417a4.5 4.5 0 1 1 3.56-3.559M7.62 23.176c-.42-.42-.553-1.045-.34-1.598s1.322-.96 1.322-.96M23.175 7.62a1.5 1.5 0 0 0-1.598-.34c-.553.212-.96 1.322-.96 1.322m-8.755 16.695a1.5 1.5 0 0 1-2.121 0M25.297 9.74a1.5 1.5 0 0 1 0 2.122M7.62 23.175l2.12 2.122m2.122 0l13.435-13.435m0-2.122l-2.121-2.12M8.601 20.617l5.128-3.352m6.888-8.664l-3.352 5.128m2.728 11.921a3.99 3.99 0 0 1 0-5.657a3.99 3.99 0 0 1 5.657 0l4.243 4.243a3.99 3.99 0 0 1 0 5.657");
}

.n2nrxxbua {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M37.318 35.904a1 1 0 1 1-1.414 1.414M17.264 13.73l-2.876-2.877m-.658 6.411l-2.877-2.876");
}

.y9-rdjbwm {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M35.196 29.54c1.567 1.566 1.567 4.09 0 5.656s-4.09 1.567-5.657 0l-4.242-4.242a3.99 3.99 0 0 1 0-5.657m-5.304.353l2.122 2.122m10.96-.354l2.122 2.122m-1.769 10.252l1.415 1.414c.707.708 6.717 1.768 7.424 1.061s-.353-6.717-1.06-7.424l-1.415-1.415m-6.364 6.364l2.475-2.475m1.414-1.414l2.475-2.475");
}
</style><path class="fk2jehbqx"/><path class="y9-rdjbwm"/><path class="n2nrxxbua"/>`,
		"fallback": "arcticons:shlink",
	});
}

export default Component;
