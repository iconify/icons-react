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
		"content": `<style>.g2wj9jbhp {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M9.5 5.5h29c2.216 0 4 1.784 4 4v29c0 2.216-1.784 4-4 4h-29c-2.216 0-4-1.784-4-4v-29c0-2.216 1.784-4 4-4");
}

.j-e83pbtd {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M22.5 23.74a2.513 2.513 0 0 1-2.513 2.513c-1.543 0-2.01-.811-2.487-1.257c-.476-.445-.944-1.257-2.487-1.257a2.513 2.513 0 0 0-2.513 2.513M38.75 14L32 34l-6.5-20");
}
</style><path class="g2wj9jbhp"/><path class="j-e83pbtd"/>`,
		"fallback": "arcticons:vern",
	});
}

export default Component;
