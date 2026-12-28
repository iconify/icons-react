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

.nhbgvbbke {
  fill: var(--svg-color--fff, #fff);
  d: path("m12.358 7.294l-1.46-2.353H4l7.93 14.118l1.482-2.47l-5.266-9.295zm-2.26 1.412h2.862l1.143 1.901l3.036-5.666H20l-5.896 10.485z");
}

.rlgb7db0c {
  fill: var(--svg-color--0085ff, #0085ff);
  d: path("M24 0H0v24h24z");
}

.t_ev7s-sv {
  d: path("M0 0h24v24H0z");
}
</style><g class="ft5dv1b6b"><g clip-path="url(#SVGGJ5CPOeH)"><path class="rlgb7db0c"/><path class="nhbgvbbke"/></g><defs><clipPath id="SVGGJ5CPOeH"><path class="t_ev7s-sv"/></clipPath></defs></g>`,
		"fallback": "token-branded:verse-background",
	});
}

export default Component;
