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
		"content": `<style>.bu38n8bxn {
  d: path("M4 6h16v12.232H4z");
}

.ft5dv1b6b {
  fill: none;
}

.gxw_cq56r {
  stroke: var(--svg-color--fff, #fff);
  stroke-width: var(--svg-stroke-width--2-256px, 2.256px);
  d: path("M19.808 6.024H4.196a.143.143 0 0 0-.144.143v11.907c0 .079.064.143.144.143h15.612c.08 0 .143-.064.143-.143V6.167a.143.143 0 0 0-.143-.143Z");
}

.m0c6i0bgb {
  fill: var(--svg-color--0054fa, #0054fa);
  d: path("M24 0H0v24h24z");
}

.ng09jqb2g {
  fill: var(--svg-color--fff, #fff);
  d: path("M7.726 8.827H8.99l.816 6.784H8.734l-.12-1.476h-.567l-.12 1.476H6.91zm.504 3.016l-.11 1.394h.422l-.12-1.394l-.082-1.173h-.028zm3.825 3.768h-1.091V8.827h1.43c.779 0 1.256.459 1.256 1.284v1.668c0 .816-.477 1.274-1.256 1.274h-.34zm.009-3.373h.238c.183 0 .257-.165.257-.459v-1.668c0-.303-.074-.468-.257-.468h-.238zm2.842 3.373V8.827h2.127v.899h-1.036v2.007h.926v.899h-.926v2.08h1.036v.899z");
}

.t_ev7s-sv {
  d: path("M0 0h24v24H0z");
}
</style><g class="ft5dv1b6b"><g clip-path="url(#SVGGJ5CPOeH)"><path class="m0c6i0bgb"/><g clip-path="url(#SVGxaOBDeDu)"><path class="gxw_cq56r"/><path class="ng09jqb2g"/></g></g><defs><clipPath id="SVGGJ5CPOeH"><path class="t_ev7s-sv"/></clipPath><clipPath id="SVGxaOBDeDu"><path class="bu38n8bxn"/></clipPath></defs></g>`,
		"fallback": "token-branded:apechain-background",
	});
}

export default Component;
