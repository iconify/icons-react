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
		"content": `<style>.mqtahbcwv {
  fill: var(--svg-color--2188b6, #2188b6);
  d: path("M29.54 26.27a5 5 0 0 0-2 .91a12 12 0 0 1-2.91 1.32a1 1 0 0 1-.5.28a32 32 0 0 1-3.21.29q-.89-.01-1-.39a.8.8 0 0 1 .4-1l-.25-.19c-.08-.08-.17-.25-.2-.19c-.11.27-.17.95-.47 1.25a1.5 1.5 0 0 1-1.66 0c-.51-.28 0-.91 0-.91a.36.36 0 0 1-.5-.16a2.5 2.5 0 0 1-.28-1.48a2.7 2.7 0 0 1 .88-1.44a4.6 4.6 0 0 1 .33-2.2a5 5 0 0 1 1.57-1.84s-1-1.07-.6-2c.23-.63.33-.63.4-.66a2 2 0 0 0 .73-.43a2.6 2.6 0 0 1 2.2-.85s.58-1.77 1.12-1.43a10 10 0 0 1 .77 1.45s.63-.38.7-.24a6 6 0 0 1 .27 3.07a7 7 0 0 1-1.3 2.7a6 6 0 0 1 1.3 1.87a6 6 0 0 1 .14 2.6a3 3 0 0 0 1.7-.65a4 4 0 0 1 2.13-.8a.54.54 0 0 1 .23 1.05Z");
}

.oqiqno76k {
  fill: var(--svg-color--7abddc, #7abddc);
  d: path("M25.7 13.7H.5l3.8 12.8h25.2z");
}

.snbuu5b_q {
  fill: var(--svg-color--7abddc, #7abddc);
  d: path("M27.5 5.5h-9.3l-2.1 4.2H4.4v16.8h25.2v-21Zm0 18.7H6.6V11.8h20.8Zm0-14.5h-8.2l1.1-2.1h7.1Z");
}
</style><path class="snbuu5b_q"/><path class="oqiqno76k"/><path class="mqtahbcwv"/>`,
		"fallback": "vscode-icons:folder-type-yarn-opened",
	});
}

export default Component;
