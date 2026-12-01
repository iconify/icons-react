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
		"content": `<style>.a9tnkcczi {
  fill: var(--svg-color--7bbedb, #7bbedb);
  d: path("M25.7 13.7H.5l3.8 12.8h25.2z");
}

.d2kvgvbvc {
  fill-rule: evenodd;
}

.g9e4ebpyw {
  fill: var(--svg-color--00adee, #00adee);
  d: path("M21.045 23.41v.962a15.7 15.7 0 0 1-7.5-1.516l.473-.75a15.26 15.26 0 0 0 7.027 1.3Z");
}

.h_uyucc9j {
  fill: var(--svg-color--231f20, #231f20);
  d: path("M23.638 13.937h.994v2.299h-.994z");
}

.p1kuqpbrw {
  fill: var(--svg-color--7bbedb, #7bbedb);
  d: path("M27.5 5.5h-9.3l-2.1 4.2H4.4v16.8h25.2v-21Zm0 18.7H6.6V11.8h20.8Zm0-14.5h-8.2l1.1-2.1h7.1Z");
}

.pvan7jg5l {
  fill: var(--svg-color--00adee, #00adee);
  d: path("M22.072 23.35a10.7 10.7 0 0 0 4.484-1.3l.587.75a12.8 12.8 0 0 1-5.071 1.517a13.6 13.6 0 0 0 .441 2.8h7.337V11.589h-7.81a19.34 19.34 0 0 0-2.968 8.381h3.506a15.4 15.4 0 0 0-.506 3.375Zm-6.717-9.413h.995v2.299h-.995z");
}

.v0ad6tx4i {
  fill: var(--svg-color--c6e9fa, #c6e9fa);
  d: path("M21.045 24.372a15.7 15.7 0 0 1-7.5-1.516l.473-.75a15.26 15.26 0 0 0 7.027 1.3c0 .082.1-1.533.245-2.413h-3.403a21.65 21.65 0 0 1 3.033-9.408h-10.2v15.526h10.716a22 22 0 0 1-.391-2.739");
}

.wdro1fphv {
  fill: var(--svg-color--231f20, #231f20);
  d: path("M22.072 23.35a10.7 10.7 0 0 0 4.484-1.3l.587.75a12.8 12.8 0 0 1-5.071 1.517a12.3 12.3 0 0 0 1.354 5.087l-.848.446c-1.549-2.445-1.826-5.739-1.288-8.853h-3.403A21.5 21.5 0 0 1 22.871 8.85l.734.636a19.1 19.1 0 0 0-4.533 10.484h3.506a15.4 15.4 0 0 0-.506 3.375Z");
}
</style><path class="p1kuqpbrw"/><path class="a9tnkcczi"/><g class="d2kvgvbvc"><path class="v0ad6tx4i"/><path class="pvan7jg5l"/><path class="h_uyucc9j"/><path class="wdro1fphv"/><path class="g9e4ebpyw"/></g>`,
		"fallback": "vscode-icons:folder-type-macos-opened",
	});
}

export default Component;
