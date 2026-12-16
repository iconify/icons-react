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
		"content": `<style>.jxqpc8b7h {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M13.886 26.46c5.986-.775 15.04 1.505 17.848 2.437c4.931 1.262 4.785 3.337 9.355 7.24c1.4 1.195 2.478-1.334 2.408-2.477c-.283-4.603-9.727-7.008-11.412-9.565c-1.444-2.136 3.59-2.517 1.344-4.954c-2.035-1.801-2.628 2.206-3.69 1.394c-3.25-2.507-8.082-.14-7.812-1.183c.33-1.731 9.003-5.92 6.458-7.35c-3.42-2.257-8.262 4.622-9.385 5.545c-.879.287-1.835-.437-2.748-.302c-1.705.083-4.392 1.293-4.452 2.577c-.115 2.246 3.83 1.634 3.73 2.807c-.23 2.858-11.03 1.404-11.03 5.044s6.187-.812 9.335-1.213z");
}
</style><path class="jxqpc8b7h"/>`,
		"fallback": "arcticons:freenet",
	});
}

export default Component;
