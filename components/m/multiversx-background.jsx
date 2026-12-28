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

.lov2r0bmi {
  fill: var(--svg-color--23f7dd, #23f7dd);
  d: path("M24 0H0v24h24z");
}

.ryus0bcfz {
  fill: var(--svg-color--000, #000);
  d: path("m13 12l7-3.748L18.798 6l-6.537 2.45a.7.7 0 0 1-.523 0L5.202 6L4 8.26L11 12l-7 3.74L5.202 18l6.536-2.45a.7.7 0 0 1 .523 0L18.798 18L20 15.728z");
}

.t_ev7s-sv {
  d: path("M0 0h24v24H0z");
}
</style><g class="ft5dv1b6b"><g clip-path="url(#SVGGJ5CPOeH)"><path class="lov2r0bmi"/><path class="ryus0bcfz"/></g><defs><clipPath id="SVGGJ5CPOeH"><path class="t_ev7s-sv"/></clipPath></defs></g>`,
		"fallback": "token-branded:multiversx-background",
	});
}

export default Component;
