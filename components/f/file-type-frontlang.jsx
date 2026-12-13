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
		"content": `<style>.ev9h_de4j {
  stop-color: var(--svg-color--a000ff, #a000ff);
}

.lanpi-brd {
  d: path("m8.3 15.3l2.9-2.9a1.2 1.2 0 0 1 .9-.4h9.1l-1.8 2.4a1.1 1.1 0 0 1-.9.4h-7.2l-3 3a.35.35 0 0 1-.6-.25v-1.3a1.4 1.4 0 0 1 .6-1Z");
}

.me-pmwbkb {
  d: path("M12.3 17.1h7.8l-1.4 1.8a1 1 0 0 1-.8.4h-2.1v5.1L14 25.9a.35.35 0 0 1-.6-.27v-6.3h-2.9Z");
}

.mokvwll-u {
  d: path("M8 1.7h12.4l9.4 9.3v16.2a3.1 3.1 0 0 1-3.1 3.1H8a4.8 4.8 0 0 1-4.8-4.8v-19A4.8 4.8 0 0 1 8 1.7");
}

.ne5lulucx {
  stop-color: var(--svg-color--168bff, #168bff);
}

.ofeqtlbwb {
  stop-color: var(--svg-color--11182d, #11182d);
}

.paleebbcz {
  stop-color: var(--svg-color--00c8ff, #00c8ff);
}

.qo7a_ccua {
  stop-color: var(--svg-color--315bff, #315bff);
}

.rkjlwbbav {
  d: path("M8 3.1h11.8v5.8a2.5 2.5 0 0 0 2.5 2.5h6.1v15.8a1.8 1.8 0 0 1-1.8 1.8H8a3.4 3.4 0 0 1-3.4-3.4V6.5A3.4 3.4 0 0 1 8 3.1");
}

.t_nxhac6o {
  stop-color: var(--svg-color--00d5ff, #00d5ff);
}

.v8hcitd-x {
  stop-color: var(--svg-color--090d1d, #090d1d);
}
</style><defs><linearGradient id="SVGoD9tibwu" x1="0" x2="1" y1="0" y2="1"><stop offset="0" class="paleebbcz"/><stop offset=".52" class="qo7a_ccua"/><stop offset="1" class="ev9h_de4j"/></linearGradient><linearGradient id="SVGy16IN2Hu" x1="0" x2="1" y1="0" y2="1"><stop offset="0" class="t_nxhac6o"/><stop offset=".52" class="ne5lulucx"/><stop offset="1" class="ev9h_de4j"/></linearGradient><linearGradient id="SVGXKnHWc7r" x1="0" x2="1" y1="0" y2="1"><stop offset="0" class="ofeqtlbwb"/><stop offset="1" class="v8hcitd-x"/></linearGradient></defs><path fill="url(#SVGoD9tibwu)" transform="matrix(.96 0 0 .96 .64 .64)" class="mokvwll-u"/><path fill="url(#SVGXKnHWc7r)" transform="matrix(.96 0 0 .96 .64 .64)" class="rkjlwbbav"/><path fill="url(#SVGy16IN2Hu)" transform="matrix(.96 0 0 .96 .64 .64)" class="lanpi-brd"/><path fill="url(#SVGy16IN2Hu)" transform="matrix(.96 0 0 .96 .64 .64)" class="me-pmwbkb"/>`,
		"fallback": "vscode-icons:file-type-frontlang",
	});
}

export default Component;
