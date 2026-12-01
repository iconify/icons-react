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
		"content": `<style>.a_qi-gc_o {
  fill: var(--svg-color--0a0a0a, #0a0a0a);
  d: path("m17.7 21.46l4.98-3.7c.24-.19.6-.12.71.16a4.1 4.1 0 0 1-.88 4.5a4.05 4.05 0 0 1-4.47.89l-1.7.79a5.6 5.6 0 0 0 7.23-.6a5.6 5.6 0 0 0 1.5-5.29c-.61-2.65.15-3.71 1.72-5.88l.11-.16l-2.06 2.08v-.01zm-1.03.9a4.03 4.03 0 0 1 .04-5.77a4.1 4.1 0 0 1 4.48-.9l1.69-.78a5 5 0 0 0-1.14-.63a5.6 5.6 0 0 0-6.1 1.23a5.7 5.7 0 0 0-1.22 6.13c.63 1.56-.41 2.67-1.47 3.78c-.37.4-.75.8-1.05 1.21z");
}

.adu851edp {
  fill: var(--svg-color--bbb, #bbb);
  d: path("M27.5 5.5h-9.3l-2.1 4.2H4.4v16.8h25.2v-21Zm0 18.7H6.6V11.8h20.8Zm0-14.5h-8.2l1.1-2.1h7.1Z");
}

.dqn-syb3z {
  fill: var(--svg-color--bbb, #bbb);
  d: path("M25.7 13.7H.5l3.8 12.8h25.2z");
}

.hbl-pxkny {
  fill: var(--svg-color--fff, #fff);
  fill-rule: evenodd;
  d: path("M29.9 19.4A10.5 10.5 0 1 1 19.4 8.9a10.5 10.5 0 0 1 10.5 10.5");
}
</style><path class="adu851edp"/><path class="dqn-syb3z"/><path class="hbl-pxkny"/><path class="a_qi-gc_o"/>`,
		"fallback": "vscode-icons:folder-type-grok-opened",
	});
}

export default Component;
