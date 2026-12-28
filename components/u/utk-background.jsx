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
		"content": `<style>.c7sbsnbbl {
  fill: var(--svg-color--7c4dff, #7c4dff);
  d: path("M24 0H0v24h24z");
}

.ft5dv1b6b {
  fill: none;
}

.qpoptryqj {
  fill: var(--svg-color--fff, #fff);
  d: path("M12.86 12L20 8.152l-1.2-2.327l-6.537 2.667a.7.7 0 0 1-.524 0L5.2 5.827L4 8.152L11.14 12L4 15.848l1.2 2.327l6.538-2.667a.7.7 0 0 1 .523 0l6.537 2.668l1.2-2.328z");
}

.t_ev7s-sv {
  d: path("M0 0h24v24H0z");
}
</style><g class="ft5dv1b6b"><g clip-path="url(#SVGGJ5CPOeH)"><path class="c7sbsnbbl"/><path class="qpoptryqj"/></g><defs><clipPath id="SVGGJ5CPOeH"><path class="t_ev7s-sv"/></clipPath></defs></g>`,
		"fallback": "token-branded:utk-background",
	});
}

export default Component;
