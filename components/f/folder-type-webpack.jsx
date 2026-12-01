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
		"content": `<style>.bow5c8bgj {
  stop-color: var(--svg-color--b9d1f8, #b9d1f8);
}

.ezk-b-b1n {
  stop-color: var(--svg-color--9cb6e0, #9cb6e0);
}

.lajt-ccsc {
  fill: var(--svg-color--fff, #fff);
  fill-opacity: var(--svg-fill-opacity--0-1, 0.1);
  d: path("m20.8 8.9l-9.1 5.28l9.1 4.95l9.1-4.92Zm0 10.91l-9.1 4.83l9.1 5.24l9.07-5.28z");
}

.sabca2ywv {
  stop-color: var(--svg-color--93b4e7, #93b4e7);
}

.vjl_kw_iy {
  d: path("m21.9 10.03l-9.08 5.24v10.49L21.9 31l9.08-5.24V15.27Z");
}

.wn33kkb2p {
  fill: var(--svg-color--5578bf, #5578bf);
  d: path("M27.5 5.5h-9.3l-2.1 4.2H4.4v16.8h25.2v-21Zm0 4.2h-8.2l1.1-2.1h7.1Z");
}

.ycf8jyb_q {
  fill: var(--svg-color--6f95db, #6f95db);
  d: path("m20.8 14.25l-4.5 2.6v5.2l4.5 2.6l4.5-2.6v-5.2Z");
}
</style><defs><radialGradient id="SVGuUHzSYzL" cx="0" cy="0" r="1" gradientTransform="matrix(8.298 0 0 -9.582 21.6 19.78)" gradientUnits="userSpaceOnUse"><stop offset="0" class="sabca2ywv"/><stop offset=".59" class="bow5c8bgj"/><stop offset="1" class="ezk-b-b1n"/></radialGradient></defs><path class="wn33kkb2p"/><path fill="url(#SVGuUHzSYzL)" transform="translate(-1.1 -1.1)" class="vjl_kw_iy"/><path class="ycf8jyb_q"/><path class="lajt-ccsc"/>`,
		"fallback": "vscode-icons:folder-type-webpack",
	});
}

export default Component;
