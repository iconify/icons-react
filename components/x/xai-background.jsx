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

.sh39zacpd {
  fill: var(--svg-color--fff, #fff);
  fill-rule: evenodd;
  d: path("M15.26 16.192H8.74l2.323-4.026l-1.58-2.735L4 18.928h16L12 5.072l-1.58 2.736z");
}

.t_ev7s-sv {
  d: path("M0 0h24v24H0z");
}

.x_xyf6b3l {
  fill: var(--svg-color--ff253a, #ff253a);
  d: path("M24 0H0v24h24z");
}
</style><g class="ft5dv1b6b"><g clip-path="url(#SVGGJ5CPOeH)"><path class="x_xyf6b3l"/><path class="sh39zacpd"/></g><defs><clipPath id="SVGGJ5CPOeH"><path class="t_ev7s-sv"/></clipPath></defs></g>`,
		"fallback": "token-branded:xai-background",
	});
}

export default Component;
