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

.kq36gib9x {
  fill: var(--svg-color--fff, #fff);
  d: path("M11.765 4.47v10.118L4 19.058zm.47 0v10.118L20 19.058zM12 15.06l-7.765 4.47h15.53z");
}

.t_ev7s-sv {
  d: path("M0 0h24v24H0z");
}

.y59sxsm9r {
  fill: var(--svg-color--b41870, #b41870);
  d: path("M24 0H0v24h24z");
}
</style><g class="ft5dv1b6b"><g clip-path="url(#SVGGJ5CPOeH)"><path class="y59sxsm9r"/><path class="kq36gib9x"/></g><defs><clipPath id="SVGGJ5CPOeH"><path class="t_ev7s-sv"/></clipPath></defs></g>`,
		"fallback": "token-branded:algb-background",
	});
}

export default Component;
