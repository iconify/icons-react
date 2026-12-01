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
		"content": `<style>.f2ehv2b1u {
  fill: var(--svg-color--ff4785, #ff4785);
  d: path("m25.81 10.1l-.1 2.26l.04.1a.15.15 0 0 0 .2.03l.88-.67l.75.59a.15.15 0 0 0 .2-.02l.04-.1l-.1-2.3l1.12-.09a1 1 0 0 1 1.06.94V28.9a1 1 0 0 1-1 1.01h-.05l-13.38-.6a1 1 0 0 1-.95-.97l-.62-16.5a1 1 0 0 1 .94-1.05z");
}

.fn90x9bby {
  fill: var(--svg-color--fff, #fff);
  d: path("M23.26 17.44c0 .4 2.62.2 2.98-.07c0-2.67-1.43-4.07-4.04-4.07s-4.07 1.43-4.07 3.56c0 3.71 5 3.78 5 5.8a.8.8 0 0 1-.68.91h-.2c-.8 0-1.12-.4-1.08-1.79c0-.3-3.04-.4-3.13 0c-.23 3.36 1.85 4.33 4.24 4.33c2.31 0 4.13-1.24 4.13-3.48c0-3.98-5.08-3.87-5.08-5.84a.84.84 0 0 1 .76-.91h.19c.37 0 1.03.07.98 1.56");
}

.s0uab3bnm {
  fill: var(--svg-color--db7b96, #db7b96);
  d: path("M25.7 13.7H.5l3.8 12.8h25.2z");
}

.u94w2ftqe {
  fill: var(--svg-color--fff, #fff);
  d: path("m25.72 12.36l.09-2.27l1.92-.12l.09 2.31l-.04.1a.15.15 0 0 1-.2.03l-.75-.6l-.87.68a.15.15 0 0 1-.21-.03a.1.1 0 0 1-.03-.1");
}

.x-8c7znkn {
  fill: var(--svg-color--db7b96, #db7b96);
  d: path("M27.5 5.5h-9.3l-2.1 4.2H4.4v16.8h25.2v-21Zm0 18.7H6.6V11.8h20.8Zm0-14.5h-8.2l1.1-2.1h7.1Z");
}
</style><path class="x-8c7znkn"/><path class="s0uab3bnm"/><path class="u94w2ftqe"/><path class="f2ehv2b1u"/><path class="fn90x9bby"/>`,
		"fallback": "vscode-icons:folder-type-story-opened",
	});
}

export default Component;
