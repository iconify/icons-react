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
		"content": `<style>.a_n5-gnhm {
  fill: var(--svg-color--db7b7b, #db7b7b);
  d: path("M25.7 13.7H.5l3.8 12.8h25.2z");
}

.qqsgq4w4m {
  fill: var(--svg-color--db7b7b, #db7b7b);
  d: path("M27.5 5.5h-9.3l-2.1 4.2H4.4v16.8h25.2v-21Zm0 18.7H6.6V11.8h20.8Zm0-14.5h-8.2l1.1-2.1h7.1Z");
}

.w_k83-xoa {
  fill: var(--svg-color--df4f4f, #df4f4f);
  d: path("m8.9 9.32l18 19.05a.84.84 0 0 0 1.08-.08a.8.8 0 0 0 .1-1zm5.7 1.8l13.7 14.77a.84.84 0 0 0 1.07-.08a.8.8 0 0 0 .11-1zm-4 3.85l13.7 14.77a.84.84 0 0 0 1.08-.08a.8.8 0 0 0 .1-1zm8.81-2.3l9.57 10.31a.6.6 0 0 0 .75-.05a.56.56 0 0 0 .08-.7zm-7.5 6.77l9.57 10.31a.6.6 0 0 0 .76-.05a.56.56 0 0 0 .07-.7zm12.42-4.54l4.33 4.69a.3.3 0 0 0 .38-.02a.25.25 0 0 0 .03-.33zM14.3 24.2l4.34 4.68a.3.3 0 0 0 .37-.02a.25.25 0 0 0 .04-.33z");
}
</style><path class="qqsgq4w4m"/><path class="a_n5-gnhm"/><path class="w_k83-xoa"/>`,
		"fallback": "vscode-icons:folder-type-light-meteor-opened",
	});
}

export default Component;
