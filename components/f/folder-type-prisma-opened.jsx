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
		"content": `<style>.ae54e4bhf {
  fill: var(--svg-color--14587f, #14587f);
  d: path("M27.5 5.5h-9.3l-2.1 4.2H4.4v16.8h25.2v-21Zm0 18.7H6.6V11.8h20.8Zm0-14.5h-8.2l1.1-2.1h7.1Z");
}

.d2kvgvbvc {
  fill-rule: evenodd;
}

.gnnu-kbzy {
  fill: var(--svg-color--0c344b, #0c344b);
  d: path("m27.42 25.02l-8.52 2.55a.36.36 0 0 1-.46-.42l3.05-14.73a.3.3 0 0 1 .35-.22a.3.3 0 0 1 .21.16l5.65 12.09a.43.43 0 0 1-.2.55Zm1.46-.6l-6.53-14a1.1 1.1 0 0 0-.9-.6a1 1 0 0 0-1 .49L13.4 21.9a1.1 1.1 0 0 0 0 1.16l3.5 5.42a1.1 1.1 0 0 0 1.25.46L28.2 25.9a1.1 1.1 0 0 0 .7-1.32l-.06-.16Z");
}

.nzde7bb9d {
  fill: var(--svg-color--fff, #fff);
  d: path("m29.82 24.33l-.11-.3l-6.54-14a2 2 0 0 0-1.66-1.13h-.13a2 2 0 0 0-1.67.94l-7.09 11.58a2 2 0 0 0 0 2.13l3.47 5.42a2 2 0 0 0 1.71.93a2 2 0 0 0 .57-.08l10.06-3a2 2 0 0 0 1.39-2.49");
}

.ulurwmbpo {
  fill: var(--svg-color--14587f, #14587f);
  d: path("M25.7 13.7H.5l3.8 12.8h25.2z");
}
</style><path class="ae54e4bhf"/><path class="ulurwmbpo"/><g class="d2kvgvbvc"><path class="nzde7bb9d"/><path class="gnnu-kbzy"/></g>`,
		"fallback": "vscode-icons:folder-type-prisma-opened",
	});
}

export default Component;
