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
		"content": `<style>.agpq7elns {
  fill-rule: evenodd;
  d: path("M23.7 17.1a5 5 0 0 1 1.4.2l.5-1l1.4.8l-.5 1a5.2 5.2 0 0 1 1 1l1-.4l.7 1.5l-1 .5a5.2 5.2 0 0 1 0 1.4l1 .5l-.7 1.4l-1-.4a5.2 5.2 0 0 1-1 1l.5 1l-1.4.8l-.5-1a5 5 0 0 1-1.4.1l-.5 1l-1.4-.7l.4-1.1a5.2 5.2 0 0 1-1-1l-1 .5l-.8-1.4l1-.6a5 5 0 0 1 0-1.3l-1-.6l.8-1.4l1 .5a5.2 5.2 0 0 1 1-1l-.4-1.1l1.4-.7l.5 1Zm-.1 2.2a2 2 0 1 0 0 4a2 2 0 0 0 0-4");
}

.eu2jm903e {
  stop-color: var(--svg-color--2682ff, #2682ff);
}

.ev9h_de4j {
  stop-color: var(--svg-color--a000ff, #a000ff);
}

.fxp81f2ga {
  d: path("m8.2 13.4l2.4-2.4a1.1 1.1 0 0 1 .8-.3h8.2l-1.5 2a1 1 0 0 1-.8.4h-6.4l-2.5 2.5a.35.35 0 0 1-.6-.25v-1.2a1.2 1.2 0 0 1 .4-.8Z");
}

.jrpenaczy {
  d: path("M8 1.5h12.2l9.3 9.5v16.1a3.4 3.4 0 0 1-3.4 3.4H8a4.8 4.8 0 0 1-4.8-4.8V6.3A4.8 4.8 0 0 1 8 1.5");
}

.ofeqtlbwb {
  stop-color: var(--svg-color--11182d, #11182d);
}

.qo7a_ccua {
  stop-color: var(--svg-color--315bff, #315bff);
}

.t_nxhac6o {
  stop-color: var(--svg-color--00d5ff, #00d5ff);
}

.v8hcitd-x {
  stop-color: var(--svg-color--090d1d, #090d1d);
}

.vsvpqvbwe {
  d: path("M11 15.5h7.1l-1.4 1.7a.9.9 0 0 1-.7.3h-1.5v4.3L13 23.1a.35.35 0 0 1-.6-.27v-5.4H9.9Z");
}

.zkbwmu3jl {
  d: path("M8 3h11.6v5.9a2.5 2.5 0 0 0 2.5 2.5H28v15.7a2 2 0 0 1-2 2H8a3.4 3.4 0 0 1-3.4-3.4V6.4A3.4 3.4 0 0 1 8 3");
}
</style><defs><linearGradient id="SVGOwCS8cjU" x1="0" x2="1" y1="0" y2="1"><stop offset="0" class="t_nxhac6o"/><stop offset=".52" class="qo7a_ccua"/><stop offset="1" class="ev9h_de4j"/></linearGradient><linearGradient id="SVGXKnHWc7r" x1="0" x2="1" y1="0" y2="1"><stop offset="0" class="ofeqtlbwb"/><stop offset="1" class="v8hcitd-x"/></linearGradient><linearGradient id="SVGzaNkYeQL" x1="0" x2="1" y1="0" y2="1"><stop offset="0" class="t_nxhac6o"/><stop offset=".55" class="eu2jm903e"/><stop offset="1" class="ev9h_de4j"/></linearGradient></defs><path fill="url(#SVGOwCS8cjU)" transform="matrix(.96 0 0 .96 .64 .64)" class="jrpenaczy"/><path fill="url(#SVGXKnHWc7r)" transform="matrix(.96 0 0 .96 .64 .64)" class="zkbwmu3jl"/><path fill="url(#SVGzaNkYeQL)" transform="matrix(.96 0 0 .96 .64 .64)" class="fxp81f2ga"/><path fill="url(#SVGzaNkYeQL)" transform="matrix(.96 0 0 .96 .64 .64)" class="vsvpqvbwe"/><path fill="url(#SVGzaNkYeQL)" transform="matrix(.96 0 0 .96 .64 .64)" class="agpq7elns"/>`,
		"fallback": "vscode-icons:file-type-frontlangconfig",
	});
}

export default Component;
