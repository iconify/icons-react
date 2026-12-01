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
		"content": `<style>.fuv_7wbhl {
  fill: var(--svg-color--ff931e, #ff931e);
  d: path("M13.8 23.346h2.8v2.8h-2.8zm0-4.2h2.8v2.801h-2.8zm4.2 0h2.8v2.801H18zm4.2 0H25v2.801h-2.8zm-4.2 4.2h2.8v2.8H18zm4.2 0H25v2.8h-2.8z");
}

.j_9hjdbnw {
  fill: var(--svg-color--dbad7b, #dbad7b);
  d: path("M27.5 5.5h-9.3l-2.1 4.2H4.4v16.8h25.2v-21Zm0 18.7H6.6V11.8h20.8Zm0-14.5h-8.2l1.1-2.1h7.1Z");
}

.nfts3qtls {
  fill: var(--svg-color--dbad7b, #dbad7b);
  d: path("M25.7 13.7H.5l3.8 12.8h25.2z");
}

.vo9dpfpmp {
  fill: var(--svg-color--675f58, #675f58);
  d: path("M27.925 13.28H10.874A1.98 1.98 0 0 0 8.9 15.254v12.675a1.98 1.98 0 0 0 1.974 1.971h17.051a1.98 1.98 0 0 0 1.975-1.974V15.254a1.98 1.98 0 0 0-1.975-1.974");
}

.ztpwb4brf {
  fill: var(--svg-color--ccc, #ccc);
  d: path("M28.825 27.926a.905.905 0 0 1-.9.9H10.874a.905.905 0 0 1-.9-.9V16.52h18.85z");
}
</style><path class="j_9hjdbnw"/><path class="nfts3qtls"/><path class="vo9dpfpmp"/><path class="ztpwb4brf"/><path class="fuv_7wbhl"/>`,
		"fallback": "vscode-icons:folder-type-template-opened",
	});
}

export default Component;
