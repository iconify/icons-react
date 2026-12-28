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
		"content": `<style>.b0fkp-ivh {
  fill: var(--svg-color--fff, #fff);
  d: path("M4 4a8 8 0 0 1 8 8a8 8 0 0 1-8-8m16 16a8 8 0 0 1-8-8a8 8 0 0 1 8 8m-8-8a4 4 0 0 1 4-4a4 4 0 0 1-4 4m0 0a4 4 0 0 1-4 4a4 4 0 0 1 4-4");
}

.ft5dv1b6b {
  fill: none;
}

.kckx8exqg {
  fill: var(--svg-color--30bf54, #30bf54);
  d: path("M24 0H0v24h24z");
}

.t_ev7s-sv {
  d: path("M0 0h24v24H0z");
}
</style><g class="ft5dv1b6b"><g clip-path="url(#SVGGJ5CPOeH)"><path class="kckx8exqg"/><path class="b0fkp-ivh"/></g><defs><clipPath id="SVGGJ5CPOeH"><path class="t_ev7s-sv"/></clipPath></defs></g>`,
		"fallback": "token-branded:mint-background",
	});
}

export default Component;
