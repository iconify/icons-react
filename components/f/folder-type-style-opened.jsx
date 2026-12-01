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
		"content": `<style>.fqa943bcj {
  fill: var(--svg-color--fff, #fff);
  d: path("M27.15 19.33c-1.69 0-1.93.76-1.93 1.3a7 7 0 0 0 .2 1.42a7 7 0 0 1 .19 1.44c0 1.78-1.5 2.41-3.46 2.41h-.5v-.97h.4c1.34-.01 1.9-.54 1.9-1.52a8 8 0 0 0-.16-1.27a6 6 0 0 1-.19-1.33a1.83 1.83 0 0 1 1.71-1.92v-.03a1.83 1.83 0 0 1-1.71-1.9a6 6 0 0 1 .19-1.34a8 8 0 0 0 .17-1.24c0-.95-.5-1.5-1.88-1.51h-.43v-.97h.48c2.02 0 3.48.69 3.48 2.3a8 8 0 0 1-.2 1.46a8 8 0 0 0-.19 1.47c0 .62.24 1.3 1.93 1.3Z");
}

.knjnwpbdl {
  fill: var(--svg-color--1572b6, #1572b6);
  d: path("M13.07 27.8L11.38 8.9H29.9l-1.69 18.9l-7.58 2.1z");
}

.n7b7bzbat {
  fill: var(--svg-color--7cb0d8, #7cb0d8);
  d: path("M27.5 5.5h-9.3l-2.1 4.2H4.4v16.8h25.2v-21Zm0 18.7H6.6V11.8h20.8Zm0-14.5h-8.2l1.1-2.1h7.1Z");
}

.vmfnqzbqw {
  fill: var(--svg-color--ebebeb, #ebebeb);
  d: path("M14.15 18.43c1.7 0 1.93-.68 1.93-1.3a8 8 0 0 0-.2-1.47a8 8 0 0 1-.18-1.46c0-1.62 1.43-2.3 3.46-2.3h.5v.97h-.43c-1.4 0-1.88.56-1.88 1.5a6 6 0 0 0 .16 1.25a6 6 0 0 1 .17 1.34c.02 1.12-.64 1.68-1.72 1.9v.03a1.8 1.8 0 0 1 1.72 1.92a6 6 0 0 1-.17 1.33a6 6 0 0 0-.16 1.27c0 .98.54 1.52 1.88 1.52h.42v.97h-.5c-1.97 0-3.45-.63-3.45-2.4a8 8 0 0 1 .2-1.45a7 7 0 0 0 .18-1.42c0-.54-.23-1.3-1.93-1.3Z");
}

.yi3dvjbkc {
  fill: var(--svg-color--33a9dc, #33a9dc);
  d: path("m20.64 28.3l6.13-1.7l1.44-16.16h-7.57z");
}

.z86jnui4p {
  fill: var(--svg-color--7cb0d8, #7cb0d8);
  d: path("M25.7 13.7H.5l3.8 12.8h25.2z");
}
</style><path class="n7b7bzbat"/><path class="z86jnui4p"/><path class="knjnwpbdl"/><path class="yi3dvjbkc"/><path class="vmfnqzbqw"/><path class="fqa943bcj"/>`,
		"fallback": "vscode-icons:folder-type-style-opened",
	});
}

export default Component;
