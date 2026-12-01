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
		"content": `<style>.a81p8yn7l {
  fill: var(--svg-color--f48120, #f48120);
  d: path("M21.96 26.2a1.5 1.5 0 0 0-.16-1.36a1.6 1.6 0 0 0-1.11-.58l-9.18-.1c-.06 0-.1-.06-.16-.06a.1.1 0 0 1 0-.16q.06-.16.2-.16l9.24-.1a3.3 3.3 0 0 0 2.7-2L24 20.3c0-.05.05-.1 0-.16a6.01 6.01 0 0 0-11.55-.63a3 3 0 0 0-1.9-.53a2.75 2.75 0 0 0-2.43 2.43a3 3 0 0 0 .05.95a3.85 3.85 0 0 0-3.74 3.85a2 2 0 0 0 .05.58a.2.2 0 0 0 .16.16h16.93c.11 0 .22-.06.22-.16z");
}

.bad8w5b9n {
  fill: var(--svg-color--faad3f, #faad3f);
  d: path("M24.86 20.3h-.27q-.08.01-.15.1l-.38 1.27a1.5 1.5 0 0 0 .16 1.37a1.6 1.6 0 0 0 1.11.58l1.95.1c.06 0 .11.06.16.06a.1.1 0 0 1 0 .16q-.06.16-.2.16l-2.01.1a3.3 3.3 0 0 0-2.7 2l-.1.48c-.05.06 0 .16.1.16h6.97a.14.14 0 0 0 .16-.16a6 6 0 0 0 .2-1.37a5.05 5.05 0 0 0-5-5.01");
}

.c6arxkjsa {
  fill: var(--svg-color--cd7b05, #cd7b05);
  d: path("M25.7 13.7H.5l3.8 12.8h25.2z");
}

.n6dpezb2u {
  fill: var(--svg-color--cd7b05, #cd7b05);
  d: path("M27.5 5.5h-9.3l-2.1 4.2H4.4v16.8h25.2v-21Zm0 18.7H6.6V11.8h20.8Zm0-14.5h-8.2l1.1-2.1h7.1Z");
}

.xgi7a0sai {
  fill: var(--svg-color--fff, #fff);
  d: path("m27.5 21.04l-2.96-.69l-.53-.2l-13.56.1v6.54l17.04.05z");
}
</style><path class="n6dpezb2u"/><path class="c6arxkjsa"/><path class="a xgi7a0sai"/><path class="a81p8yn7l b"/><path class="bad8w5b9n c"/>`,
		"fallback": "vscode-icons:folder-type-cloudflare-opened",
	});
}

export default Component;
