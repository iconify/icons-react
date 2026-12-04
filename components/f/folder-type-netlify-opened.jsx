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
		"content": `<style>.hncjlxxtt {
  fill: var(--svg-color--014d4b, #014d4b);
  d: path("M27.5 5.5h-9.3l-2.1 4.2H4.4v16.8h25.2v-21Zm0 18.7H6.6V11.8h20.8Zm0-14.5h-8.2l1.1-2.1h7.1Z");
}

.mr0ms_b-m {
  fill: var(--svg-color--014d4b, #014d4b);
  d: path("M25.7 13.7H.5l3.8 12.8h25.2z");
}

.ou935lnyv {
  fill: var(--svg-color--d2d2d2, #d2d2d2);
  d: path("m17.1 19.38l8.98 2.73c.3.09.49.04.67-.15l2.58-2.54a.537.537 0 0 0 0-.79l-2.57-2.55c-.19-.18-.37-.22-.67-.13l-8.99 2.73c-.37.11-.37.58 0 .7m-1.61 1.21l-.03 4.85c0 .49.1.75.33.98l2.87 2.89c.23.24.51.24.72 0l2.47-2.47q.36-.36 0-.72l-5.76-5.76c-.25-.26-.6-.12-.6.23m0-3.12c-.03.34.35.48.6.22l5.76-5.76c.24-.23.24-.51 0-.72l-2.47-2.5c-.21-.21-.48-.21-.72 0l-2.87 2.9c-.23.24-.32.42-.32.73zm-3.58 4.38q-.37.34-.72 0l-2.47-2.47c-.24-.21-.24-.49 0-.72l2.47-2.48q.36-.35.72 0l2.47 2.47c.24.24.24.52 0 .73z");
}
</style><path class="hncjlxxtt"/><path class="mr0ms_b-m"/><path class="ou935lnyv"/>`,
		"fallback": "vscode-icons:folder-type-netlify-opened",
	});
}

export default Component;
