import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":32,"height":32};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.bq53zre-s {
  fill: var(--svg-color--d32626, #d32626);
  d: path("M25.7 13.7H.5l3.8 12.8h25.2z");
}

.p52lpzbjp {
  fill: var(--svg-color--007acc, #007acc);
  d: path("M16.18 21.42L11 25.3l-2.13-.71l5.25-5.2l-5.25-5.2l2.13-.71l5.17 3.9l8.58-8.49l5.14 2.18v16.64l-5.14 2.18Zm2.68-2.02l5.9 4.45v-8.9Z");
}

.wxzuxrbni {
  fill: var(--svg-color--d32626, #d32626);
  d: path("M27.5 5.5h-9.3l-2.1 4.2H4.4v16.8h25.2v-21Zm0 18.7H6.6V11.8h20.8Zm0-14.5h-8.2l1.1-2.1h7.1Z");
}
</style><path class="wxzuxrbni"/><path class="bq53zre-s"/><path class="p52lpzbjp"/>`,
		"fallback": "vscode-icons:folder-type-vscode-test2-opened",
	});
}

export default Component;
