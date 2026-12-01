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
		"content": `<style>.g6sfy55lo {
  fill: var(--svg-color--e44f26, #e44f26);
  d: path("M13.07 27.8L11.38 8.9H29.9l-1.69 18.9l-7.58 2.1z");
}

.j9mcj_a3z {
  fill: var(--svg-color--db917b, #db917b);
  d: path("M27.5 5.5h-9.3l-2.1 4.2H4.4v16.8h25.2v-21Zm0 18.7H6.6V11.8h20.8Zm0-14.5h-8.2l1.1-2.1h7.1Z");
}

.r6dkipb5x {
  fill: var(--svg-color--fff, #fff);
  d: path("m19.9 22.91l-6-3.6V18l6-3.61v2.02l-3.84 2.24l3.83 2.24zm1.5 0v-2.02l3.85-2.24l-3.86-2.24V14.4l6 3.6v1.33z");
}

.tua1-tbrm {
  fill: var(--svg-color--f1662a, #f1662a);
  d: path("m20.64 28.3l6.13-1.7l1.44-16.16h-7.57z");
}

.w4_63ubgd {
  fill: var(--svg-color--db917b, #db917b);
  d: path("M25.7 13.7H.5l3.8 12.8h25.2z");
}
</style><path class="j9mcj_a3z"/><path class="w4_63ubgd"/><path class="g6sfy55lo"/><path class="tua1-tbrm"/><path class="r6dkipb5x"/>`,
		"fallback": "vscode-icons:folder-type-view-opened",
	});
}

export default Component;
