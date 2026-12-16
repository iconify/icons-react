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
		"content": `<style>.zh4b4zs6k {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("m6.25 5.5l10.5 6v11l-10.5-6zm12.5 6.5l10.5 6v11l-10.5-6zm0 13.5l10.5 6v11l-10.5-6zm23-13.5l-10.5 6v11l10.5-6z");
}
</style><path class="zh4b4zs6k"/>`,
		"fallback": "arcticons:hashicorp-terraform",
	});
}

export default Component;
