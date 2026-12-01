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
		"content": `<style>.am1lfccbq {
  stop-color: var(--svg-color--fd2eff, #fd2eff);
}

.emzhxebyp {
  d: path("M28.6 13.04c-10.07.43-19.22 2.53-25.17 5.78l-1.31 5.63a1.5 1.5 0 0 0 1.54 1.95h19.85a2.6 2.6 0 0 0 2.45-1.95z");
  opacity: var(--svg-opacity--0-1, 0.1);
}

.ex3c_r7pv {
  fill: var(--svg-color--2aa7c9, #2aa7c9);
  stroke-linecap: round;
  stroke-width: var(--svg-stroke-width--76-72px, 76.72px);
  d: path("M8.56 22.84s9.94-6.83 10-7");
}

.f41r_ebqv {
  stop-color: var(--svg-color--ff2ef5, #ff2ef5);
  stop-opacity: 0;
}

.g-udw5puc {
  fill: var(--svg-color--ff4bfa, #ff4bfa);
  stroke-linecap: round;
  stroke-width: var(--svg-stroke-width--76-72px, 76.72px);
  d: path("M18.56 15.82c.06-.19-7-7.56-7-7.56");
}

.h8ilcfb1t {
  fill: var(--svg-color--c58dff, #c58dff);
  d: path("M8.5 5.6h19.84a1.52 1.52 0 0 1 1.54 1.95l-3.92 16.9a2.6 2.6 0 0 1-2.45 1.95H3.66a1.52 1.52 0 0 1-1.54-1.95l3.92-16.9A2.6 2.6 0 0 1 8.5 5.6");
}

.ijo6zmuji {
  stop-color: var(--svg-color--ff45fe, #ff45fe);
  stop-opacity: 0.8;
}

.l3a4ce07u {
  fill: var(--svg-color--f3a2ff, #f3a2ff);
  d: path("M23.54 26.36H3.7a1.6 1.6 0 0 1-1.27-.56a1.6 1.6 0 0 1-.26-1.36L6.09 7.52a2.5 2.5 0 0 1 2.37-1.88H28.3a1.5 1.5 0 0 1 1.53 1.93l-3.92 16.9a2.5 2.5 0 0 1-2.37 1.89M8.46 5.84a2.3 2.3 0 0 0-2.17 1.73l-3.92 16.9a1.4 1.4 0 0 0 .22 1.2a1.4 1.4 0 0 0 1.1.49h19.85a2.3 2.3 0 0 0 2.17-1.73l3.92-16.9a1.3 1.3 0 0 0-1.33-1.69Z");
  opacity: var(--svg-opacity--0-94, 0.94);
}

.ma61pcc4a {
  stop-color: var(--svg-color--ff5cf1, #ff5cf1);
  stop-opacity: 0;
}

.nfizjsblg {
  d: path("M8.5 5.6a2.6 2.6 0 0 0-2.46 1.95l-3.92 16.9a1.5 1.5 0 0 0 1.54 1.95h19.85a2.6 2.6 0 0 0 2.45-1.95l3.92-16.9a1.5 1.5 0 0 0-1.55-1.95Z");
}

.q1j8zccml {
  fill: var(--svg-color--fd4bff, #fd4bff);
  d: path("M23.5 26.47H3.68a1.7 1.7 0 0 1-1.34-.6a1.7 1.7 0 0 1-.28-1.44l3.93-16.9a2.7 2.7 0 0 1 2.51-2h19.85a1.58 1.58 0 0 1 1.6 2.03l-3.92 16.91a2.7 2.7 0 0 1-2.51 2M8.49 5.67a2.6 2.6 0 0 0-2.38 1.9l-3.92 16.9a1.5 1.5 0 0 0 .25 1.32a1.5 1.5 0 0 0 1.23.55H23.5a2.6 2.6 0 0 0 2.38-1.9l3.92-16.9a1.45 1.45 0 0 0-1.48-1.87Z");
  opacity: var(--svg-opacity--0-94, 0.94);
}

.q234ivbjv {
  fill: var(--svg-color--fff, #fff);
  d: path("M19.93 23.93h-4.89a1.23 1.23 0 1 1 0-2.45h4.89a1.23 1.23 0 0 1 0 2.45");
  opacity: var(--svg-opacity--0-75, 0.75);
}

.r5em6bbaq {
  stop-color: var(--svg-color--ff8bf5, #ff8bf5);
}

.stui2mbih {
  stop-color: var(--svg-color--fff, #fff);
  stop-opacity: 0;
}

.u96va_w1f {
  fill: var(--svg-color--fff, #fff);
  d: path("M8.82 24.05a1.23 1.23 0 0 1-.7-2.24c2.77-1.9 6.94-4.78 8.8-6.11a415 415 0 0 0-5.66-6.05a1.23 1.23 0 0 1 1.78-1.69c.02.02 1.68 1.76 3.3 3.5l2.27 2.44l.76.86a1.5 1.5 0 0 1 .5 1.54c-.17.49-.17.49-5.43 4.14l-4.93 3.4a1.2 1.2 0 0 1-.7.21");
}

.vc--wpv5i {
  stop-color: var(--svg-color--fff, #fff);
}

.x--_k5b2r {
  stop-color: var(--svg-color--ff73fc, #ff73fc);
  stop-opacity: 0;
}

.y77wp8f2i {
  fill: none;
  stroke-linecap: round;
  stroke-width: var(--svg-stroke-width--100px, 100px);
  d: path("M8.73 23.12h1.12");
}
</style><g transform="translate(.15)scale(.98886)"><defs><radialGradient id="SVGlgRqdcCB" cx="439.71" cy="531.72" r="48.27" gradientTransform="matrix(.36 .402 -.11 .081 -84.33 -207.75)" gradientUnits="userSpaceOnUse"><stop offset="0" class="am1lfccbq"/><stop offset=".3" class="f41r_ebqv"/></radialGradient><radialGradient id="SVGEQJKkNcF" cx="15345.55" cy="143.64" r="83.24" gradientTransform="matrix(.031 .03 -.075 .062 -452.16 -448.4)" gradientUnits="userSpaceOnUse"><stop offset="0" class="r5em6bbaq"/><stop offset="1" class="x--_k5b2r"/></radialGradient><radialGradient id="SVGLaEyldqU" cx="-1212.07" cy="801.22" r="27.89" gradientTransform="matrix(-1.048 -.5 1.117 -.527 -2147.58 -161.35)" gradientUnits="userSpaceOnUse"><stop offset="0" class="ijo6zmuji"/><stop offset=".15" class="ma61pcc4a"/></radialGradient><linearGradient id="SVGcapuUcrW" x1="-113.5" x2="-113.5" y1="935.47" y2="964.61" gradientTransform="translate(129.5 -947.5)" gradientUnits="userSpaceOnUse"><stop offset="0" class="vc--wpv5i"/><stop offset="1" class="stui2mbih"/></linearGradient></defs><path class="h8ilcfb1t"/><path class="q1j8zccml"/><path class="l3a4ce07u"/><path stroke="url(#SVGlgRqdcCB)" class="g-udw5puc"/><path stroke="url(#SVGEQJKkNcF)" class="ex3c_r7pv"/><path stroke="url(#SVGLaEyldqU)" class="y77wp8f2i"/><path class="u96va_w1f"/><path class="q234ivbjv"/><path class="emzhxebyp"/><path fill="url(#SVGcapuUcrW)" class="nfizjsblg"/></g>`,
		"fallback": "vscode-icons:file-type-powershell-psm2",
	});
}

export default Component;
