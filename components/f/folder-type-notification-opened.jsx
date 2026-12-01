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
		"content": `<style>.c0-pirwna {
  fill: var(--svg-color--fff, #fff);
  d: path("M25.43 18.5a.68.68 0 1 1 .69.7a.66.66 0 0 1-.69-.64zm.25-1.07l-.17-3.46h1.2l-.16 3.46Z");
}

.hd19y3b6r {
  fill: var(--svg-color--eaea28, #eaea28);
  d: path("M25.74 24H13.2q0-2.66.02-5.3a6.1 6.1 0 0 1 3.13-5.5a15 15 0 0 1 1.71-.74a1.7 1.7 0 0 1-.16-1.45a2 2 0 0 1 .6-.83a1.6 1.6 0 0 1 1.93 0c.7.5.83 1.16.45 2.29l1.98.82a4.6 4.6 0 0 0 2.88 7.8Zm-13.09.84a.8.8 0 0 0-.88.6a10 10 0 0 0-.2 1.66c-.03.58.09.68.69.68l4.22-.01c.35 0 .54.07.66.44a2.4 2.4 0 0 0 2.37 1.64a2.4 2.4 0 0 0 2.29-1.69a.47.47 0 0 1 .54-.4h.02l4.39.01c.27 0 .57-.04.59-.34a3.4 3.4 0 0 0-.28-2.14a.8.8 0 0 0-.77-.45q-3.42.02-6.84 0c-3.42-.01-4.53.03-6.8 0m13.46-12.01a3.71 3.71 0 1 0 .05 0Zm-14.58 4.23c0-.04-.26-4.16 4.62-5.89l-.23-.64a7.3 7.3 0 0 0-4.56 4a6 6 0 0 0-.5 2.58Z");
}

.j36mn4bkh {
  fill: var(--svg-color--969b57, #969b57);
  d: path("M25.7 13.7H.5l3.8 12.8h25.2z");
}

.jqa4cbb2x {
  fill: var(--svg-color--969b57, #969b57);
  d: path("M27.5 5.5h-9.3l-2.1 4.2H4.4v16.8h25.2v-21Zm0 18.7H6.6V11.8h20.8Zm0-14.5h-8.2l1.1-2.1h7.1Z");
}
</style><path class="jqa4cbb2x"/><path class="j36mn4bkh"/><path class="hd19y3b6r"/><path class="c0-pirwna"/>`,
		"fallback": "vscode-icons:folder-type-notification-opened",
	});
}

export default Component;
