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
		"content": `<style>.kkasdmb5z {
  fill: currentColor;
  d: path("M19 3a2 2 0 0 1 2 2v.172a3 3 0 0 1-.879 2.121l-4.828 4.828a1 1 0 0 0-.293.707v3.936a3 3 0 0 1-1.658 2.683L12.236 20A2.234 2.234 0 0 1 9 18v-5.172a1 1 0 0 0-.293-.707L3.879 7.293A3 3 0 0 1 3 5.172V5a2 2 0 0 1 2-2Z");
}
</style><path class="kkasdmb5z"/>`,
		"fallback": "coolicons:filter-fill-round",
	});
}

export default Component;
