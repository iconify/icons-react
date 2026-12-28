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
		"content": `<style>.bkh2clbho {
  fill: var(--svg-color--0095f1, #0095f1);
  d: path("M24 0H0v24h24z");
}

.ft5dv1b6b {
  fill: none;
}

.of75-pz8t {
  fill: var(--svg-color--fff, #fff);
  d: path("M6.5 20H11V4H9.875c.16 4.33-.3 13.595-3.375 16m11 0H13V4h1.125c-.16 4.33.3 13.595 3.375 16");
}

.t_ev7s-sv {
  d: path("M0 0h24v24H0z");
}
</style><g class="ft5dv1b6b"><g clip-path="url(#SVGGJ5CPOeH)"><path class="bkh2clbho"/><path class="of75-pz8t"/></g><defs><clipPath id="SVGGJ5CPOeH"><path class="t_ev7s-sv"/></clipPath></defs></g>`,
		"fallback": "token-branded:rbif-background",
	});
}

export default Component;
