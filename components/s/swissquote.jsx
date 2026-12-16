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
		"content": `<style>.cpk0fnbgt {
  cx: 24px;
  cy: 24px;
  r: 21.5px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.v21l3cckn {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M12.694 14.596h22.6v3.426h-22.6zm0 7.691V33.44h3.992v-4.12a2.515 2.515 0 0 1 5.03 0v4.12h4.556v-4.12a2.515 2.515 0 0 1 5.03 0v4.12h3.992V22.287z");
}
</style><path class="v21l3cckn"/><circle class="cpk0fnbgt"/>`,
		"fallback": "arcticons:swissquote",
	});
}

export default Component;
