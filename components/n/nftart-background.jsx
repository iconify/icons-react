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
		"content": `<style>.ft5dv1b6b {
  fill: none;
}

.hhv03lbxx {
  fill: var(--svg-color--fff, #fff);
  d: path("M6.5 5v5.5H4v3h1.375c.65 0 .98-.83 1.125-1.585V19h3v-8.385L15.25 19h2.25v-5.5H20v-3h-1.375c-.65 0-.98.83-1.125 1.585V5h-3v8.48L8.7 5z");
}

.maxvamb_o {
  stop-color: var(--svg-color--d6022a, #d6022a);
}

.obi04sphw {
  stop-color: var(--svg-color--3c08c3, #3c08c3);
}

.r4i437pya {
  d: path("M24 0H0v24h24z");
}

.t_ev7s-sv {
  d: path("M0 0h24v24H0z");
}
</style><g class="ft5dv1b6b"><g clip-path="url(#SVGGJ5CPOeH)"><path fill="url(#SVG0NtEyduY)" class="r4i437pya"/><path class="hhv03lbxx"/></g><defs><linearGradient id="SVG0NtEyduY" x1="4" x2="18.619" y1="7.217" y2="18.381" gradientUnits="userSpaceOnUse"><stop class="maxvamb_o"/><stop offset="1" class="obi04sphw"/></linearGradient><clipPath id="SVGGJ5CPOeH"><path class="t_ev7s-sv"/></clipPath></defs></g>`,
		"fallback": "token-branded:nftart-background",
	});
}

export default Component;
