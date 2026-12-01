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
		"content": `<style>.ao3eiy0ef {
  fill: var(--svg-color--ebebeb, #ebebeb);
  d: path("m20.66 23.31l-2.59-.7l-.16-1.84h-2.33l.33 3.64l4.74 1.32h.01z");
}

.dp6vsbbnm {
  fill: var(--svg-color--1572b6, #1572b6);
  d: path("M13.08 27.8L11.39 8.9h18.52l-1.69 18.9l-7.58 2.1z");
}

.mdpqwqz_h {
  fill: var(--svg-color--33a9dc, #33a9dc);
  d: path("m20.65 28.3l6.13-1.7l1.44-16.16h-7.57z");
}

.nn__cbzay {
  fill: var(--svg-color--fff, #fff);
  d: path("M20.65 17.3h3.07l.2-2.38h-3.27V12.6h5.81l-.05.62l-.57 6.4h-5.19z");
}

.u_1vr7b9g {
  fill: var(--svg-color--7bb6db, #7bb6db);
  d: path("M25.7 13.7H.5l3.8 12.8h25.2z");
}

.xkgu7b3sg {
  fill: var(--svg-color--fff, #fff);
  d: path("m23.52 19.51l-.28 3.1l-2.58.7v2.42l4.75-1.32l.03-.4l.4-4.5z");
}

.y68kv_x_u {
  fill: var(--svg-color--ebebeb, #ebebeb);
  d: path("M20.66 12.6v2.32h-5.6L15 14.4l-.1-1.18l-.06-.62zm-.01 4.7v2.31H18.1l-.04-.52l-.11-1.18l-.06-.62z");
}

.ya--3tblv {
  fill: var(--svg-color--7bb6db, #7bb6db);
  d: path("M27.5 5.5h-9.3l-2.1 4.2H4.4v16.8h25.2v-21Zm0 18.7H6.6V11.8h20.8Zm0-14.5h-8.2l1.1-2.1h7.1Z");
}
</style><path class="ya--3tblv"/><path class="u_1vr7b9g"/><path class="dp6vsbbnm"/><path class="mdpqwqz_h"/><path class="nn__cbzay"/><path class="ao3eiy0ef"/><path class="xkgu7b3sg"/><path class="y68kv_x_u"/>`,
		"fallback": "vscode-icons:folder-type-css2-opened",
	});
}

export default Component;
