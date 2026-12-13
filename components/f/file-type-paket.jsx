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
		"content": `<style>.c6i3_jteh {
  fill: var(--svg-color--f2f2f2, #f2f2f2);
  d: path("m13.11 21.55l-4.72-2.36c-.27-.13-.48.02-.48.35v3.16a1 1 0 0 0 .48.83l4.74 2.37c.26.13.48-.02.48-.35v-3.2a1 1 0 0 0-.5-.8m-1.07 2.6l-3.02-1.51a.5.5 0 0 1-.24-.44c0-.2.1-.3.24-.2l3.02 1.5a.5.5 0 0 1 .24.45q-.02.29-.24.2m.44-1.1L9.02 21.3a.5.5 0 0 1-.24-.44q.01-.27.24-.2l3.46 1.75a.5.5 0 0 1 .24.44c0 .2-.11.27-.24.2");
}

.dfxrn6bhv {
  fill: var(--svg-color--0a6ec9, #0a6ec9);
  d: path("m2 9.03l14-6.95l14 6.96v.9l-14 7L2 10Z");
}

.kout7lkmp {
  fill: var(--svg-color--0568c1, #0568c1);
  d: path("m2 9l14 7l14-7v13.97l-14.04 6.95L2 22.97Z");
}

.r8y__xbtd {
  fill: var(--svg-color--99c7f2, #99c7f2);
  d: path("m21.69 13.17l2.84-1.4v4.4l-.77-.16l-.8 1l-1.27-.1Z");
}

.rr2mrabkq {
  fill: var(--svg-color--0663b4, #0663b4);
  d: path("M16 29.9V16L2.1 9.1H2v13.87l13.96 6.95Z");
}

.uqfg5l0lr {
  fill: var(--svg-color--add4f7, #add4f7);
  d: path("m7.7 6.21l13.99 6.96l2.84-1.4l-14.02-6.96Z");
}
</style><path class="dfxrn6bhv"/><path class="kout7lkmp"/><path class="rr2mrabkq"/><path class="uqfg5l0lr"/><path class="r8y__xbtd"/><path class="c6i3_jteh"/>`,
		"fallback": "vscode-icons:file-type-paket",
	});
}

export default Component;
