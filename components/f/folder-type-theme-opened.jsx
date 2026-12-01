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
		"content": `<style>.aamxs6sap {
  fill: var(--svg-color--f89b36, #f89b36);
  d: path("m24.06 18.7l-.98-.98a.24.24 0 0 0-.33-.06h-.01l-.06.08l-.83 1.09a.2.2 0 0 0 0 .3h.02l.73.74a.22.22 0 0 0 .32.03l1.12-.84l.14-.2z");
}

.c5gn04q8i {
  fill: var(--svg-color--f60000, #f60000);
  d: path("M20.62 16.31a1.2 1.2 0 0 1-.86-.32a.6.6 0 0 1-.05-.86l.05-.05a1.3 1.3 0 0 1 1.7 0a.6.6 0 0 1 .05.86l-.08.08a1.2 1.2 0 0 1-.81.3");
}

.db-_fb_al {
  fill: var(--svg-color--fe0, #fe0);
  d: path("M13 17.4a1.5 1.5 0 0 1-1.06-.4a.7.7 0 0 1-.09-1l.09-.08a1.66 1.66 0 0 1 2.12 0a.7.7 0 0 1 .09 1l-.13.12a1.5 1.5 0 0 1-1.01.35");
}

.e4xay4e6m {
  fill: var(--svg-color--3783ff, #3783ff);
  d: path("M10.15 21.58a2.5 2.5 0 0 1 1.59.51a1.13 1.13 0 0 1 .32 1.53a1 1 0 0 1-.32.33a2.8 2.8 0 0 1-3.2 0a1.13 1.13 0 0 1-.32-1.53a1 1 0 0 1 .33-.35a2.5 2.5 0 0 1 1.6-.5");
}

.hle9hppph {
  fill: var(--svg-color--dbaf7b, #dbaf7b);
  d: path("M27.5 5.5h-9.3l-2.1 4.2H4.4v16.8h25.2v-21Zm0 18.7H6.6V11.8h20.8Zm0-14.5h-8.2l1.1-2.1h7.1Z");
}

.i73d54-ck {
  fill: var(--svg-color--2a3e4f, #2a3e4f);
  d: path("M29.9 12.37a6 6 0 0 1-1.15 1.9a47 47 0 0 1-3.75 4.1a.5.5 0 0 1-.54.19a1 1 0 0 1-.25-.15q-.43-.41-.84-.84a.47.47 0 0 1-.08-.65l.05-.06l.06-.05a48 48 0 0 1 4.1-3.7a9 9 0 0 1 1.42-.94a3 3 0 0 1 .5-.2a.35.35 0 0 1 .47.2Z");
}

.m_2u05bcj {
  fill: var(--svg-color--7e8c8d, #7e8c8d);
  d: path("m18.9 21.86l.03.01a2.26 2.26 0 0 0 2.98-.46a1.5 1.5 0 0 0 .4-1.21a1.2 1.2 0 0 0-1-1.01a1 1 0 0 0-.92.4a2 2 0 0 0-.28.66a2.6 2.6 0 0 1-1.21 1.59Z");
}

.m32cocb3u {
  fill: var(--svg-color--32495d, #32495d);
  d: path("m23.78 17.97l6.12-5.81s.04-.4-.47-.2s-.8-.18-6.1 4.9a.44.44 0 0 0 .03.7Z");
}

.o0zo6pbuo {
  fill: var(--svg-color--e9bb42, #e9bb42);
  d: path("m22.2 19.49l1.38-1.28l-.5-.5a.24.24 0 0 0-.34-.04l-.06.07c-.2.26-1.15 1.07-.81 1.4Z");
}

.qolx4tbej {
  fill: var(--svg-color--dbaf7b, #dbaf7b);
  d: path("M25.7 13.7H.5l3.8 12.8h25.2z");
}

.rl-hozdjg {
  fill: var(--svg-color--4c1ac6, #4c1ac6);
  d: path("M14.76 24.31a2.8 2.8 0 0 1 1.8.57a1.24 1.24 0 0 1 .36 1.68a1 1 0 0 1-.37.38a3.2 3.2 0 0 1-3.6 0a1.24 1.24 0 0 1-.39-1.68a1 1 0 0 1 .4-.4a2.8 2.8 0 0 1 1.8-.55");
}

.tfziojjuq {
  fill: var(--svg-color--ff8c00, #ff8c00);
  d: path("M16.76 16.02a1.2 1.2 0 0 1-.86-.32a.6.6 0 0 1-.04-.86l.04-.05a1.3 1.3 0 0 1 1.7 0a.6.6 0 0 1 .05.86l-.08.08a1.2 1.2 0 0 1-.8.3");
}

.tpmzq7bdb {
  fill: var(--svg-color--a86749, #a86749);
  d: path("M26.2 15.78a8 8 0 0 1 1.58 1.42a4.7 4.7 0 0 1 .17 6.09a5.2 5.2 0 0 1-3.17 1.76a9 9 0 0 1-3.38-.07a11 11 0 0 0-1.6-.18a.9.9 0 0 0-1.05.73v.01a1 1 0 0 0 .18.75a11 11 0 0 0 .85 1.1a2 2 0 0 1 .52 1a.8.8 0 0 1-.49.94a6.4 6.4 0 0 1-3.14.55a15 15 0 0 1-7.73-2.55A6.8 6.8 0 0 1 6 22.9a6 6 0 0 1 1-4.54a10 10 0 0 1 4.32-3.6a15 15 0 0 1 11.67-.6c.04.02 3.13 1.67 3.2 1.61");
}

.ydb912b4d {
  fill: var(--svg-color--8f9fa0, #8f9fa0);
  d: path("M18.9 21.86s3.91-1.13 2.66-2.61c0 0-.86-.4-1.46 1a4 4 0 0 1-1.2 1.61");
}

.zfag99kri {
  fill: var(--svg-color--4de94c, #4de94c);
  d: path("M9.86 20.33a2 2 0 0 1-1.17-.37a.9.9 0 0 1-.3-1.21a1 1 0 0 1 .3-.3a2.1 2.1 0 0 1 2.45.02a.9.9 0 0 1 .24 1.21a1 1 0 0 1-.23.24a2 2 0 0 1-1.29.41");
}
</style><path class="hle9hppph"/><path class="qolx4tbej"/><path class="tpmzq7bdb"/><path class="e4xay4e6m"/><path class="zfag99kri"/><path class="db-_fb_al"/><path class="rl-hozdjg"/><path class="i73d54-ck"/><path class="m_2u05bcj"/><path class="aamxs6sap"/><path class="tfziojjuq"/><path class="ydb912b4d"/><path class="o0zo6pbuo"/><path class="m32cocb3u"/><path class="c5gn04q8i"/>`,
		"fallback": "vscode-icons:folder-type-theme-opened",
	});
}

export default Component;
