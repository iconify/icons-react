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
		"content": `<style>.b9_f2y6tv {
  fill: var(--svg-color--fff, #fff);
  d: path("M4 12.944V11.06h2.466c.226 0 .438.099.57.282l2.818 3.991l4.31-9.506a.71.71 0 0 1 .64-.414H20v1.882h-4.447l-4.927 11.012a.47.47 0 0 1-.81.085l-3.755-5.45z");
}

.ft5dv1b6b {
  fill: none;
}

.q0nj1tbdr {
  fill: var(--svg-color--3ccf8d, #3ccf8d);
  d: path("M24 0H0v24h24z");
}

.t_ev7s-sv {
  d: path("M0 0h24v24H0z");
}
</style><g class="ft5dv1b6b"><g clip-path="url(#SVGGJ5CPOeH)"><path class="q0nj1tbdr"/><path class="b9_f2y6tv"/></g><defs><clipPath id="SVGGJ5CPOeH"><path class="t_ev7s-sv"/></clipPath></defs></g>`,
		"fallback": "token-branded:xrd-background",
	});
}

export default Component;
