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
		"content": `<style>.iqw0m2s1m {
  fill: var(--svg-color--00a23c, #00a23c);
  d: path("M26.47 16.2a3.7 3.7 0 0 1 1.87 1.08a5 5 0 0 1 .72.96c0 .03-1.3.9-2.08 1.4q-.06 0-.28-.3a1.7 1.7 0 0 0-1.4-.85c-.91-.06-1.5.42-1.49 1.21a1 1 0 0 0 .13.56c.2.41.57.66 1.73 1.17c2.15.92 3.06 1.53 3.63 2.4a4.3 4.3 0 0 1 .35 3.64a4 4 0 0 1-3.31 2.37a9 9 0 0 1-2.28-.02A5.5 5.5 0 0 1 21 28.23a5 5 0 0 1-.78-1.15l.28-.18l1.11-.64l.86-.5l.18.26a4 4 0 0 0 1.14 1.1a2.8 2.8 0 0 0 2.91-.15a1.3 1.3 0 0 0 .17-1.66c-.23-.33-.71-.61-2.06-1.2A7.4 7.4 0 0 1 22 22.38a4 4 0 0 1-.82-1.5a6 6 0 0 1-.05-1.91a3.65 3.65 0 0 1 3.07-2.84a8 8 0 0 1 2.27.07m-7.03 1.25v1.22h-3.9v11.07H12.8V18.67H8.9v-1.2a12 12 0 0 1 .03-1.23c.02-.02 2.39-.03 5.26-.03l5.23.02Z");
}

.jujtyownd {
  fill: var(--svg-color--7bdb9d, #7bdb9d);
  d: path("M25.7 13.7H.5l3.8 12.8h25.2z");
}

.wt6upd-ka {
  fill: var(--svg-color--7bdb9d, #7bdb9d);
  d: path("M27.5 5.5h-9.3l-2.1 4.2H4.4v16.8h25.2v-21Zm0 18.7H6.6V11.8h20.8Zm0-14.5h-8.2l1.1-2.1h7.1Z");
}
</style><path class="wt6upd-ka"/><path class="jujtyownd"/><path class="iqw0m2s1m"/>`,
		"fallback": "vscode-icons:folder-type-typings2-opened",
	});
}

export default Component;
