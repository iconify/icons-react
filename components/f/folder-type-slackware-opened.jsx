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
		"content": `<style>.aw2fyzbks {
  d: path("M18.88 12.1c-1.79.2-3 .94-3.45 2.1c-.16.4-.2.73-.18 1.29c.04.88.3 1.46.92 1.99c.89.77 2.16 1.09 4.35 1.09c1.99 0 2.69.3 2.84 1.22c.23 1.36-1.14 2.23-3.2 2.05c-1.36-.12-2.54-.66-3.06-1.43l-.26-.45c-.28-.55-.46-.7-.85-.7q-.47 0-.67.35l-.1.17v2.93l.1.22q.18.37.54.46t1.03-.3l.37-.2l.6.13c1.32.29 1.99.38 2.95.38c.8 0 1.12-.04 1.78-.2a4 4 0 0 0 1.97-1.15c.58-.61.83-1.34.8-2.28c-.06-1.18-.51-1.96-1.46-2.48c-.7-.38-1.66-.57-3.18-.64a14 14 0 0 1-2.55-.23a1.6 1.6 0 0 1-.78-.37c-.47-.43-.43-1.27.1-1.8c.47-.47 1.1-.68 2.01-.68a4 4 0 0 1 3.35 1.49c.64.65.82.78 1.09.78a.8.8 0 0 0 .53-.25c.19-.24.22-.45.22-1.6c0-1.2-.03-1.39-.27-1.66c-.29-.3-.62-.3-1.27.03l-.43.21l-.46-.12a8 8 0 0 0-2.31-.37c-.42 0-.91 0-1.08.02z");
}

.gjk93jbla {
  fill: var(--svg-color--ababab, #ababab);
  d: path("M27.5 5.5h-9.3l-2.1 4.2H4.4v16.8h25.2v-21Zm0 18.7H6.6V11.8h20.8Zm0-14.5h-8.2l1.1-2.1h7.1Z");
}

.p6-rq_bbf {
  d: path("M9.88 21.3V26l20-.02l.01-.36l.01-.35H10.1V16.7h-.21z");
}

.vkn_a4bgd {
  fill: var(--svg-color--ababab, #ababab);
  d: path("M25.7 13.7H.5l3.8 12.8h25.2z");
}
</style><path class="gjk93jbla"/><path class="vkn_a4bgd"/><path class="aw2fyzbks"/><path class="p6-rq_bbf"/>`,
		"fallback": "vscode-icons:folder-type-slackware-opened",
	});
}

export default Component;
