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
		"content": `<style>.k07vy1lgp {
  fill: var(--svg-color--66c3fa, #66c3fa);
  d: path("M20.5 9.84a1 1 0 0 0-.65.27h-.02l-6.13 3.55l6.12 6.12l7.36 7.36l1.4-2.53l-5.06-12.14l-2.36-2.35a1 1 0 0 0-.66-.28");
}

.ml6tz_u5s {
  fill: var(--svg-color--4c6d8a, #4c6d8a);
  d: path("M27.5 5.5h-9.3l-2.1 4.2H4.4v16.8h25.2v-21Zm0 4.2h-8.2l1.1-2.1h7.1Z");
}

.ojufevw6v {
  fill: var(--svg-color--58b6f0, #58b6f0);
  d: path("m13.73 13.68l6.26 6.26l7.2 7.22l-.52 2.74h-8.11L15.72 27a4.7 4.7 0 0 1-1.15-2.59h-.03z");
}

.piwusqbze {
  fill: var(--svg-color--235997, #235997);
  d: path("m13.68 13.64l6.26 6.27h.01l7.2 7.21l2.75-.52v-8.12L27 15.64a4.7 4.7 0 0 0-2.58-1.15v-.03z");
}

.zt2cf_edl {
  fill: var(--svg-color--215896, #215896);
  d: path("m13.72 13.63l-3.54 6.13l-.01.01a1 1 0 0 0-.27.66a1 1 0 0 0 .28.66l2.93 2.94l11.5 4.52l2.59-1.45l-.07-.07h-.02l-7.2-7.21h-.01z");
}
</style><path class="ml6tz_u5s"/><path class="k07vy1lgp"/><path class="zt2cf_edl"/><path class="piwusqbze"/><path class="ojufevw6v"/>`,
		"fallback": "vscode-icons:folder-type-dart",
	});
}

export default Component;
