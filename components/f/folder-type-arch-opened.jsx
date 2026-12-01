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
		"content": `<style>.nqz60tbvy {
  fill: var(--svg-color--7f7adc, #7f7adc);
  d: path("M27.5 5.5h-9.3l-2.1 4.2H4.4v16.8h25.2v-21Zm0 18.7H6.6V11.8h20.8Zm0-14.5h-8.2l1.1-2.1h7.1Z");
}

.poe4b57lm {
  fill: var(--svg-color--7f7adc, #7f7adc);
  d: path("M25.7 13.7H.5l3.8 12.8h25.2z");
}

.w1_dmtbxs {
  fill: var(--svg-color--1791cf, #1791cf);
  fill-rule: evenodd;
  d: path("M19.9 9.84c-.89 2.18-1.43 3.6-2.42 5.73c.6.64 1.35 1.39 2.57 2.24a11 11 0 0 1-2.85-1.63a286 286 0 0 1-7.29 13.7c3.17-1.83 5.63-2.96 7.92-3.4a6 6 0 0 1-.15-1.35v-.1c.05-2.03 1.11-3.6 2.36-3.5s2.22 1.85 2.17 3.88a6 6 0 0 1-.12 1.09c2.27.44 4.7 1.57 7.82 3.37l-1.7-3.13c-.82-.65-1.68-1.48-3.44-2.38c1.2.31 2.08.67 2.75 1.08c-5.34-9.95-5.78-11.3-7.61-15.6z");
}
</style><path class="nqz60tbvy"/><path class="poe4b57lm"/><path class="w1_dmtbxs"/>`,
		"fallback": "vscode-icons:folder-type-arch-opened",
	});
}

export default Component;
