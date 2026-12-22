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
		"content": `<style>.dou-2vk1z {
  fill: currentColor;
  d: path("M3.414 4h17.172l-6 6H9.414Zm12.293 7.707L22 5.414v6.933a1 1 0 0 1-1.747.665a2.996 2.996 0 0 0-4.4-.114a2.95 2.95 0 0 0-.781 1.425a1 1 0 0 1-.749.749a3.007 3.007 0 0 0-2.233 3.678a1 1 0 0 1-.968 1.25H3a1 1 0 0 1-1-1V5.414l6.293 6.293A1 1 0 0 0 9 12h6a1 1 0 0 0 .707-.293M19 15v2h2a1 1 0 0 1 0 2h-2v2a1 1 0 0 1-2 0v-2h-2a1 1 0 0 1 0-2h2v-2a1 1 0 0 1 2 0");
}
</style><path class="dou-2vk1z"/>`,
		"fallback": "coolicons:mail-plus-corner-fill-sharp",
	});
}

export default Component;
