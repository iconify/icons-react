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
		"content": `<style>.n8m_eabfh {
  fill: currentColor;
  d: path("M15 9a1.416 1.416 0 0 1 1 2.414L13.414 14a2 2 0 0 1-2.828 0L8 11.414A1.416 1.416 0 0 1 9 9Z");
}
</style><path class="n8m_eabfh"/>`,
		"fallback": "coolicons:caret-down-fill-round",
	});
}

export default Component;
