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
		"content": `<style>.cmegi5bfa {
  fill: var(--svg-color--02303a, #02303a);
  d: path("M28.6 13.4a3.8 3.8 0 0 0-5.3-.1a.4.4 0 0 0-.1.26a.4.4 0 0 0 .1.27l.48.48a.36.36 0 0 0 .47.03a2.18 2.18 0 0 1 2.85 3.29c-3.01 3.03-7.06-5.44-16.2-1.08a1.24 1.24 0 0 0-.6 1.65l.05.09L11.9 21a1.25 1.25 0 0 0 1.68.46l.04-.02l-.03.02l.7-.39a16 16 0 0 0 2.2-1.63a.4.4 0 0 1 .5-.01a.36.36 0 0 1 .04.5l-.05.05a17 17 0 0 1-2.29 1.73l-.02.02l-.7.39a2 2 0 0 1-.97.25a2 2 0 0 1-1.72-1L9.8 18.8c-2.85 2.01-4.58 5.89-3.65 10.8a.36.36 0 0 0 .36.29H8.2a.36.36 0 0 0 .37-.32a2.48 2.48 0 0 1 4.91 0a.36.36 0 0 0 .36.32h1.64a.4.4 0 0 0 .36-.32a2.47 2.47 0 0 1 4.91 0a.36.36 0 0 0 .36.32h1.63a.36.36 0 0 0 .36-.35c.04-2.3.65-4.93 2.42-6.25c6.1-4.57 4.49-8.49 3.07-9.9m-6.22 6.9l-1.17-.58a.73.73 0 1 1 1.16.59Z");
}

.mjzz6hb8m {
  fill: var(--svg-color--7dc1d1, #7dc1d1);
  d: path("M25.7 13.7H.5l3.8 12.8h25.2z");
}

.uzosx_v-q {
  fill: var(--svg-color--7dc1d1, #7dc1d1);
  d: path("M27.5 5.5h-9.3l-2.1 4.2H4.4v16.8h25.2v-21Zm0 18.7H6.6V11.8h20.8Zm0-14.5h-8.2l1.1-2.1h7.1Z");
}
</style><path class="uzosx_v-q"/><path class="mjzz6hb8m"/><path class="cmegi5bfa"/>`,
		"fallback": "vscode-icons:folder-type-light-gradle-opened",
	});
}

export default Component;
