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
		"content": `<style>.avzbrbf3v {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M14.461 40.263Q4.627 36.387 7.143 22.47c3.343 6.384 14.023 10.155 7.318 17.793m0 0a6.4 6.4 0 0 1 1.625 2.586");
}

.vzs5z6bjm {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M15.813 43.5a14.4 14.4 0 0 1 4.064-6.1Q44.339 31.487 40.96 4.5C35.9 15.464 10.594 17.989 19.877 37.4m-9.017-7.86a8.54 8.54 0 0 1 4.17 7.745");
}
</style><path class="avzbrbf3v"/><path class="vzs5z6bjm"/>`,
		"fallback": "arcticons:paperless-ngx",
	});
}

export default Component;
