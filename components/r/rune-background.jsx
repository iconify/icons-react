import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.a1zkku_qb {
  stop-color: var(--svg-color--0cf, #0cf);
}

.ft5dv1b6b {
  fill: none;
}

.r4i437pya {
  d: path("M24 0H0v24h24z");
}

.rpznh_s1i {
  fill: var(--svg-color--fff, #fff);
  d: path("m5 20l11.211-4.704l-3.546-3.585zM9.117 8.131l3.547 3.58L19 4z");
}

.s6e45k5td {
  stop-color: var(--svg-color--3f9, #3f9);
}

.t_ev7s-sv {
  d: path("M0 0h24v24H0z");
}
</style><g class="ft5dv1b6b"><g clip-path="url(#SVGGJ5CPOeH)"><path fill="url(#SVGNA2wBe4O)" class="r4i437pya"/><path class="rpznh_s1i"/></g><defs><linearGradient id="SVGNA2wBe4O" x1="19" x2="5" y1="12" y2="12" gradientUnits="userSpaceOnUse"><stop class="s6e45k5td"/><stop offset="1" class="a1zkku_qb"/></linearGradient><clipPath id="SVGGJ5CPOeH"><path class="t_ev7s-sv"/></clipPath></defs></g>`,
		"fallback": "token-branded:rune-background",
	});
}

export default Component;
