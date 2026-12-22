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
		"content": `<style>.d2kvgvbvc {
  fill-rule: evenodd;
}

.f61k4ibrn {
  fill: var(--svg-color--833540, #833540);
  d: path("M27.5 5.5h-9.3l-2.1 4.2H4.4v16.8h25.2v-21zm0 18.7H6.6V11.8h20.8zm0-14.5h-8.2l1.1-2.1h7.1z");
}

.ggjd6lgau {
  fill: var(--svg-color--833540, #833540);
  d: path("M25.7 13.7H.5l3.8 12.8h25.2z");
}

.lvgksbb4f {
  fill: var(--svg-color--dd344c, #dd344c);
  d: path("M10 10h20v20H10z");
}

.oo6js38li {
  fill: var(--svg-color--fff, #fff);
  d: path("m24.51 25l-5-9.5h1.43l5 9.5zm-3.2-9.86a.28.28 0 0 0-.21-.14h-2a.248.248 0 0 0-.23.36l5.27 10q.07.14.22.14h2a.247.247 0 0 0 .22-.36zm.1 9.86l-3.62-7.24l.68-1.22L22.84 25zm-2.71-9.11a.28.28 0 0 0-.21-.13a.3.3 0 0 0-.23.13l-.97 1.75a.3.3 0 0 0 0 .24l3.74 7.49q.07.14.22.14h2a.252.252 0 0 0 .22-.37zM13.68 25l3.25-5.79l.53 1.04l-1.84 3.4a.25.25 0 0 0 .22.37h3.5l.5.98zm6.04-1.34a.29.29 0 0 0-.22-.15h-3.24l1.71-3.14a.28.28 0 0 0 0-.23l-.81-1.57a.29.29 0 0 0-.22-.13a.28.28 0 0 0-.22.12l-3.69 6.57a.25.25 0 0 0 .22.37h7q.14 0 .21-.12q.08-.12.01-.24z");
}
</style><path class="f61k4ibrn"/><path class="ggjd6lgau"/><g class="d2kvgvbvc"><path class="lvgksbb4f"/><path class="oo6js38li"/></g>`,
		"fallback": "vscode-icons:folder-type-amplify-opened",
	});
}

export default Component;
