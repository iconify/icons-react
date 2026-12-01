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
		"content": `<style>.cau6jvb7b {
  fill: var(--svg-color--2b2e3b, #2b2e3b);
}

.g3hslzboo {
  d: path("M24.87 26.62a15.6 15.6 0 0 1-7.38-2.24a18 18 0 0 1-4.23-3.3l.5-.46a17 17 0 0 0 4.07 3.17c3.54 2.03 7.39 2.7 9.37 1.69a1.4 1.4 0 1 1 1.26.76a1.4 1.4 0 0 1-.8-.24a6 6 0 0 1-2.8.62m3.6-2.5a.72.72 0 1 0 .73.72a.7.7 0 0 0-.73-.72m-16.64-4.97c-.93-1.61-1.1-3.11-.45-4.22c.88-1.5 3.01-2.05 5.87-1.54l-.12.67c-2.52-.45-4.45 0-5.16 1.21c-.51.9-.35 2.15.45 3.54Z");
}

.lsr4_uefg {
  fill: var(--svg-color--a6d7dd, #a6d7dd);
  d: path("M25.7 13.7H.5l3.8 12.8h25.2z");
}

.otmjdgkmg {
  d: path("M20.1 29.9c-1.74 0-3.3-1.55-4.28-4.25l.64-.23c.86 2.38 2.22 3.8 3.64 3.8a3.6 3.6 0 0 0 2.81-2.06l.58.35c-.93 1.54-2.14 2.39-3.4 2.39m4.45-4.77l-.64-.2a17 17 0 0 0 .72-5c0-4.14-1.37-7.8-3.3-8.94a1.4 1.4 0 1 1 .18-.7v.02c2.25 1.18 3.8 5.08 3.8 9.61a18 18 0 0 1-.76 5.21M20.1 9.58a.72.72 0 1 0 .73.72a.7.7 0 0 0-.73-.72m0 11.66a1.3 1.3 0 0 1-1.3-1.03a1.3 1.3 0 0 1 .19-.99a1.32 1.32 0 0 1 2.4.43a1.3 1.3 0 0 1-.18.98a1.3 1.3 0 0 1-.83.58z");
}

.tivam5bdt {
  fill: var(--svg-color--a6d7dd, #a6d7dd);
  d: path("M27.5 5.5h-9.3l-2.1 4.2H4.4v16.8h25.2v-21Zm0 18.7H6.6V11.8h20.8Zm0-14.5h-8.2l1.1-2.1h7.1Z");
}

.wf-k18j7a {
  d: path("M11.72 26.24a1.4 1.4 0 0 1-.72-2.6c-.18-2.53 2.44-5.85 6.5-8.17a18 18 0 0 1 5.05-1.98l.14.66a17 17 0 0 0-4.85 1.9c-3.7 2.12-6.21 5.16-6.17 7.4a1.4 1.4 0 0 1 .05 2.8Zm0-2.12a.72.72 0 1 0 .73.72a.7.7 0 0 0-.73-.72m15.52-3.39l-.52-.44c1.65-1.92 2.2-3.8 1.5-5c-.51-.88-1.66-1.37-3.24-1.39v-.68c1.84.02 3.2.64 3.83 1.72c.87 1.5.3 3.6-1.57 5.8");
}
</style><path class="tivam5bdt"/><path class="lsr4_uefg"/><g class="cau6jvb7b"><path class="g3hslzboo"/><path class="wf-k18j7a"/><path class="otmjdgkmg"/></g>`,
		"fallback": "vscode-icons:folder-type-light-electron-opened",
	});
}

export default Component;
