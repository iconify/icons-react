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
		"content": `<style>.b3c2900wb {
  fill: var(--svg-color--8babbd, #8babbd);
  d: path("M25.7 13.7H.5l3.8 12.8h25.2z");
}

.bhra4zg_z {
  fill: var(--svg-color--eae9e6, #eae9e6);
  d: path("m14.29 14.9l1.3-.76v1.5z");
}

.dblbklb7b {
  fill: var(--svg-color--61a5ce, #61a5ce);
  d: path("m16.9 13.4l2.6 6.76v3.73l-1.32.75l-3.76-9.76l-.13-1.48l2.6-1.49zm-6.5-2.25v1.5l1.31-.74z");
}

.e1-tdlp6r {
  fill: var(--svg-color--3185b8, #3185b8);
  d: path("m23.42 26.15l-.02-1.5l-1.3.75z");
}

.e4opgdcfs {
  fill: var(--svg-color--eae9e6, #eae9e6);
  d: path("m15.61 20.15l-1.31.77l-1.3-.78l1.31-.75z");
}

.ezj05hbye {
  fill: var(--svg-color--3185b8, #3185b8);
  d: path("m19.5 23.89l1.3.74L22.25 21l1.12.67v-3.5l.36-.84l.95.56V16.4l-1.3-.75l1.3-.76l-1.28-.74v-1.5l-1.27-.74v1.41l-1.33 3.46v1.87l-.93.54l-.37.97z");
}

.f99dcx06x {
  fill: var(--svg-color--61a5ce, #61a5ce);
  d: path("M19.5 29.9v-1.49l1.28.74z");
}

.flumzgm_s {
  fill: var(--svg-color--eae9e6, #eae9e6);
  d: path("m29.88 10.4l-3.9 2.25l-1.29-.73l-1.3.73l-1.27-.74l2.27-1.33l1.6-.93l1.3.73l1.26-.73s1.18.63 1.33.76M16.9 11.9l-2.6 1.49l-5.19-3l2.59-1.5z");
}

.g4za_vqxx {
  fill: var(--svg-color--61a5ce, #61a5ce);
  d: path("M15.6 24.65v1.53l1.32-.76z");
}

.g94eeh2af {
  fill: var(--svg-color--eae9e6, #eae9e6);
  d: path("M11.7 13.42v-1.51l-1.32.74z");
}

.gs6ieihjg {
  fill: var(--svg-color--8babbd, #8babbd);
  d: path("M27.5 5.5h-9.3l-2.1 4.2H4.4v16.8h25.2v-21Zm0 18.7H6.6V11.8h20.8Zm0-14.5h-8.2l1.1-2.1h7.1Z");
}

.imxgefytp {
  fill: var(--svg-color--3185b8, #3185b8);
  d: path("M29.88 10.4a25 25 0 0 0-1.32-.75l-1.26.73l1.26-.73l-1.26-.75v1.48l-1.31-.73l-1.6.92l-2.26 1.34v1.41l-1.33 3.46v1.87l-.93.54l-.37.97l-2.6-6.76v-1.49L11.7 8.9l-2.6 1.5v1.53l1.62 3.9l.98.58v1.78l3.9 9.47l3.9 2.23v.01l3.9-2.25l6.5-15.75z");
}

.mbxt0nb4q {
  fill: var(--svg-color--61a5ce, #61a5ce);
  d: path("m23.4 14.15l1.29-.74v-1.5l-1.3.74z");
}

.q12fv3bsb {
  fill: var(--svg-color--3185b8, #3185b8);
  d: path("m15.6 15.65l1.3.73V14.9l-1.3-.76z");
}

.q4mwx2b-i {
  fill: var(--svg-color--3185b8, #3185b8);
  d: path("m19.5 29.89l-3.9-2.23l-3.9-9.47V16.4l-.98-.58l-1.62-3.9V10.4l1.28.75v1.5l1.32.76v-1.5l2.6 1.5l.12 1.48l3.76 9.76l2.6 1.52v2.99l-1.28-.76z");
}

.qzhidbbio {
  fill: var(--svg-color--3185b8, #3185b8);
  d: path("M27.3 10.38V8.9l1.26.75z");
}

.s_l1qy_sx {
  fill: var(--svg-color--eae9e6, #eae9e6);
  d: path("m19.5 23.89l-1.32.75l1.3.77l1.32-.78z");
}

.s8svkqrdy {
  fill: var(--svg-color--3185b8, #3185b8);
  d: path("M28.58 12.62v-1.46l-1.27.73zm-3.85 6.78l1.26-.72v1.45z");
}

.slgx4mb-n {
  fill: var(--svg-color--eae9e6, #eae9e6);
  d: path("m18.18 27.64l1.33.77v-1.55z");
}

.tn1d4obbr {
  fill: var(--svg-color--eae9e6, #eae9e6);
  d: path("m23.38 15.65l1.3-.76l1.3.76l-1.3.75z");
}

.upoi85bey {
  fill: var(--svg-color--61a5ce, #61a5ce);
  d: path("m19.48 25.41l1.31.76v2.98l2.6-1.5L29.9 11.9l-.01-1.5l-3.9 2.25v3l-1.31.75v1.48l-.95-.56l-.36.84v3.49l-1.81 1.07l-.76 1.91z");
}

.wv81oibel {
  fill: var(--svg-color--3185b8, #3185b8);
  d: path("M25.99 15.65v-3l-1.3-.73v1.49l-1.29.74z");
}

.xu0gd4b6e {
  fill: var(--svg-color--eae9e6, #eae9e6);
  d: path("M22.1 25.4v1.5l1.3-.76z");
}

.zlbqj770z {
  fill: var(--svg-color--61a5ce, #61a5ce);
  d: path("M13 18.63v1.51l1.31-.75z");
}
</style><path class="gs6ieihjg"/><path class="b3c2900wb"/><path class="imxgefytp"/><path class="q4mwx2b-i"/><path class="dblbklb7b"/><path class="g94eeh2af"/><path class="ezj05hbye"/><path class="upoi85bey"/><path class="bhra4zg_z"/><path class="q12fv3bsb"/><path class="zlbqj770z"/><path class="e4opgdcfs"/><path class="g4za_vqxx"/><path class="slgx4mb-n"/><path class="f99dcx06x"/><path class="s_l1qy_sx"/><path class="wv81oibel"/><path class="tn1d4obbr"/><path class="mbxt0nb4q"/><path class="qzhidbbio"/><path class="flumzgm_s"/><path class="s8svkqrdy"/><path class="xu0gd4b6e"/><path class="e1-tdlp6r"/>`,
		"fallback": "vscode-icons:folder-type-vagrant-opened",
	});
}

export default Component;
