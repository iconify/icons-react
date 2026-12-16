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
		"content": `<style>.b9m148b5b {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("m24.08 3l18.146 10.57l-.08 21L23.92 45L5.774 34.43l.08-21z");
}

.mkniq3bkt {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("m30.09 27.563l-6.008 3.47l-6.008-3.47v-6.938l6.008-3.468l6.008 3.468zm-3.606-16.591L24.08 12.36l-2.403-1.387V8.198l2.403-1.389l2.403 1.389zm12.471 21.6l-2.402 1.387l-2.403-1.387v-2.776l2.403-1.387l2.403 1.387zm-24.941 0L11.61 33.96l-2.403-1.387v-2.776l2.403-1.387l2.403 1.387zm-4.155-6.334c-1.23-7.758 3.986-15.07 11.722-16.434m7.425.65a14.4 14.4 0 0 1 8.607 18.458m-4.47 6.265C27.04 40.12 18.1 39.26 13.052 33.243");
}
</style><path class="mkniq3bkt"/><path class="b9m148b5b"/>`,
		"fallback": "arcticons:nginx-proxy-manager",
	});
}

export default Component;
