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

.l2hm17bbb {
  fill: var(--svg-color--fff, #fff);
  d: path("M12 8a4 4 0 1 0-8 0a4 4 0 0 0 8 0");
}

.l6ktxey1k {
  fill: var(--svg-color--fff, #fff);
  d: path("M12 16a4 4 0 1 0-8 0a4 4 0 0 0 8 0m8-8a4 4 0 1 0-8 0a4 4 0 0 0 8 0");
}

.n-1_6qkmh {
  fill: var(--svg-color--fff, #fff);
  d: path("M20 16a4 4 0 1 0-8 0a4 4 0 0 0 8 0");
}

.rj7i_vbvy {
  fill: var(--svg-color--50c07c, #50c07c);
  d: path("M24 0H0v24h24z");
}

.t_ev7s-sv {
  d: path("M0 0h24v24H0z");
}
</style><g class="ft5dv1b6b"><g clip-path="url(#SVGGJ5CPOeH)"><path class="rj7i_vbvy"/><path class="l2hm17bbb"/><path class="l6ktxey1k"/><path class="n-1_6qkmh"/></g><defs><clipPath id="SVGGJ5CPOeH"><path class="t_ev7s-sv"/></clipPath></defs></g>`,
		"fallback": "token-branded:clv-background",
	});
}

export default Component;
