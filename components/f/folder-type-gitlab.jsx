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
		"content": `<style>.ctmwv030o {
  fill: var(--svg-color--fca326, #fca326);
  d: path("m15.41 27.05l2.2 1.6l1.3 1c.3.2.8.2 1.1 0l1.3-1l2.2-1.6s-1.9-1.4-4-3z");
}

.hs18ltmtk {
  fill: var(--svg-color--fc6d26, #fc6d26);
  d: path("M13.11 19.25c-1.1-.9-2.4-1.4-3.8-1.7v.1c-.8 2.2-.1 4.7 1.8 6.1l4.4 3.3s1.9-1.4 4-3z");
}

.tyjl676ov {
  fill: var(--svg-color--e24329, #e24329);
  d: path("m29.51 17.65l-2.9-7.5c-.1-.1-.2-.3-.3-.4q-.45-.3-.9 0c-.1.1-.2.2-.3.4l-1.9 5.9h-7.8l-1.9-5.9c0-.2-.1-.3-.3-.4q-.45-.3-.9 0c-.1.1-.2.2-.3.4l-2.9 7.5v.1c-.8 2.2-.1 4.7 1.8 6.1l4.4 3.3l2.2 1.6l1.3 1c.3.2.8.2 1.1 0l1.3-1l2.2-1.6l4.4-3.3c1.9-1.5 2.6-4 1.7-6.2");
}

.yco8bymjy {
  fill: var(--svg-color--fc6d26, #fc6d26);
  d: path("M29.51 17.65c-1.4.2-2.7.8-3.9 1.7l-6.3 4.7c2.1 1.6 4 3 4 3l4.4-3.3c2-1.4 2.7-3.9 1.8-6.1");
}

.zj3g5-4xt {
  fill: var(--svg-color--bf7855, #bf7855);
  d: path("M27.5 5.5h-9.3l-2.1 4.2H4.4v16.8h25.2v-21Zm0 4.2h-8.2l1.1-2.1h7.1Z");
}
</style><path class="zj3g5-4xt"/><path class="tyjl676ov"/><path class="yco8bymjy"/><path class="ctmwv030o"/><path class="hs18ltmtk"/>`,
		"fallback": "vscode-icons:folder-type-gitlab",
	});
}

export default Component;
