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
		"content": `<style>.j-7v6sptv {
  fill: var(--svg-color--fff, #fff);
  d: path("M31 31.03V10.56H10v20.45z");
}

.jcmvogbvo {
  fill: var(--svg-color--7bd0db, #7bd0db);
  d: path("M27.5 5.5h-9.3l-2.1 4.2H4.4v16.8h25.2v-21Zm0 18.7H6.6V11.8h20.8Zm0-14.5h-8.2l1.1-2.1h7.1Z");
}

.le511dbvn {
  fill: var(--svg-color--c9e9ec, #c9e9ec);
  d: path("m15.88 16.92l10.44-6l-10.45-6l-10.42 6z");
}

.poorssbtt {
  fill: var(--svg-color--326de6, #326de6);
  d: path("M20.52 10.58a2 2 0 0 0-.84.19l-6.87 3.28a2 2 0 0 0-1.06 1.32l-1.7 7.37a2 2 0 0 0 .38 1.66l4.75 5.9a2 2 0 0 0 1.5.72h7.63a2 2 0 0 0 1.5-.72l4.76-5.9a2 2 0 0 0 .38-1.66l-1.7-7.37a2 2 0 0 0-1.06-1.32l-6.84-3.28a2 2 0 0 0-.83-.2m0 .65a1 1 0 0 1 .56.12l6.87 3.27a1.3 1.3 0 0 1 .7.88l1.7 7.38a1.3 1.3 0 0 1-.26 1.1l-4.75 5.92a1.3 1.3 0 0 1-1.02.48H16.7a1.3 1.3 0 0 1-1.02-.48l-4.75-5.9a1.4 1.4 0 0 1-.26-1.12l1.7-7.38a1.3 1.3 0 0 1 .7-.88l6.88-3.29a2 2 0 0 1 .6-.1");
}

.r-8yv6b_o {
  fill: var(--svg-color--326de6, #326de6);
  d: path("M18.37 21.56a.73.73 0 0 1-.96-.16a1 1 0 0 1-.13-.3l-.25-4.43a8.3 8.3 0 0 1 4.9 2.36zm-3.7-.57a.75.75 0 0 1-.74.7a1 1 0 0 1-.3-.07l-3.64-2.6a8.3 8.3 0 0 1 4.05-2.22l.87-.16zm10.18-1.82l.26-.25a.6.6 0 0 1 .14-.45a8 8 0 0 1 1.22-.85q.1-.07.25-.13l.46-.27l.13-.1l.06-.06a.9.9 0 0 0 .19-1.23a.8.8 0 0 0-.63-.3a1 1 0 0 0-.6.22l-.05.05l-.14.1l-.4.4l-.15.2a7 7 0 0 1-1.08.96a.4.4 0 0 1-.2.1l-.2-.04h-.06l-.32.2a13 13 0 0 0-1.1-1.02a11 11 0 0 0-5.7-2.26l-.03-.35l-.05-.06a.6.6 0 0 1-.22-.35a9 9 0 0 1 .08-1.47l.06-.3l.08-.5v-.25a.83.83 0 0 0-1.44-.63a1 1 0 0 0-.25.63v.2a2 2 0 0 0 .08.53l.06.27a7 7 0 0 1 .08 1.5a.6.6 0 0 1-.22.34l-.05.1l-.03.3a15 15 0 0 0-1.47.23a10.5 10.5 0 0 0-5.4 3.05l-.25-.2H7.9q-.07 0-.16.03l-.25-.08a7 7 0 0 1-1.08-1l-.2-.2l-.35-.4l-.13-.1q-.05 0-.06-.04a1 1 0 0 0-.6-.22a.8.8 0 0 0-.63.3a.9.9 0 0 0 .2 1.22l.05.03l.13.1l.46.27l.25.14a8 8 0 0 1 1.22.84a.5.5 0 0 1 .13.4v.06l.27.25l-.13.22a11 11 0 0 0-.82 1.57l1.55 1.9a9 9 0 0 1 .93-2.1l3.24 2.87a.73.73 0 0 1 .08 1a.5.5 0 0 1-.33.23l-1.86.54l.93 1.15a1.7 1.7 0 0 0 1.32.63l7.97-.02a1.7 1.7 0 0 0 1.32-.63l.87-1.1l-1.92-.54a.74.74 0 0 1-.52-.87a1 1 0 0 1 .17-.3l3.3-2.96a9 9 0 0 1 .93 2.2l1.58-1.99a12 12 0 0 0-.9-1.7");
}

.sqptzu6jl {
  fill: var(--svg-color--7bd0db, #7bd0db);
  d: path("M25.7 13.7H.5l3.8 12.8h25.2z");
}

.yudfdq-_i {
  fill: var(--svg-color--1fbfcf, #1fbfcf);
  d: path("M10.73 26.47a1.7 1.7 0 0 0 1.3.63h8a1.7 1.7 0 0 0 1.3-.65l4.86-6.1a2 2 0 0 0 .13-.9v-8.54l-10.44 6l-10.43-6v8.54a1.4 1.4 0 0 0 .32.9z");
}
</style><path class="jcmvogbvo"/><path class="sqptzu6jl"/><g transform="matrix(.75 0 0 .75 7.35 7.63)"><mask id="SVGSVaMacjq" width="21" height="20.45" x="10" y="10.57" maskUnits="userSpaceOnUse"><path class="j-7v6sptv"/></mask><g mask="url(#SVGSVaMacjq)" transform="translate(-11.33 -11.73)scale(1.3333)"><path class="poorssbtt"/></g><path class="yudfdq-_i"/><path class="le511dbvn"/><path class="r-8yv6b_o"/></g>`,
		"fallback": "vscode-icons:folder-type-minikube-opened",
	});
}

export default Component;
