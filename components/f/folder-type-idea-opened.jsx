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
		"content": `<style>.b1m4d4byg {
  fill: var(--svg-color--dbd47b, #dbd47b);
  d: path("M25.7 13.7H.5l3.8 12.8h25.2z");
}

.cm-b0x9yw {
  stop-color: var(--svg-color--ff021d, #ff021d);
}

.dlhwb4yft {
  d: path("M20.34 3.66L3.66 20.34A12.5 12.5 0 0 0 0 29.18V59a5 5 0 0 0 5 5h29.82c3.32 0 6.49-1.32 8.84-3.66l16.68-16.68A12.5 12.5 0 0 0 64 34.82V5a5 5 0 0 0-5-5H29.18c-3.32 0-6.49 1.32-8.84 3.66");
}

.ec6hdqb4b {
  stop-color: var(--svg-color--ff9419, #ff9419);
}

.fxr1xyban {
  stop-color: var(--svg-color--e600ff, #e600ff);
}

.j2t_0-q5e {
  d: path("M24.9 14.9H12.4v12.5h12.5z");
}

.m23ktgi_g {
  fill: var(--svg-color--fff, #fff);
  d: path("M19.27 24.59h-5.3v1.25h5.3z");
}

.qnn99cv5e {
  fill: var(--svg-color--dbd47b, #dbd47b);
  d: path("M27.5 5.5h-9.3l-2.1 4.2H4.4v16.8h25.2v-21Zm0 18.7H6.6V11.8h20.8Zm0-14.5h-8.2l1.1-2.1h7.1Z");
}
</style><defs><linearGradient id="SVGEDDnMbnv" x1=".85" x2="62.62" y1="62.72" y2="1.81" gradientUnits="userSpaceOnUse"><stop offset="0" class="ec6hdqb4b"/><stop offset=".43" class="cm-b0x9yw"/><stop offset=".99" class="fxr1xyban"/></linearGradient></defs><path class="qnn99cv5e"/><path class="b1m4d4byg"/><path fill="url(#SVGEDDnMbnv)" transform="translate(9.9 9.9)scale(.3125)" class="dlhwb4yft"/><path class="j2t_0-q5e"/><path class="m23ktgi_g"/>`,
		"fallback": "vscode-icons:folder-type-idea-opened",
	});
}

export default Component;
