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

.mumfproca {
  fill: var(--svg-color--000, #000);
  d: path("M24 0H0v24h24z");
}

.q1q-0sb3i {
  fill: var(--svg-color--fff, #fff);
  d: path("M11.185 4L7.19 6.309l3.995 2.32l3.996-2.32zm-4.532 7.848l3.986 2.301V9.542L6.653 7.24zm0 5.851L10.639 20v-4.607l-3.986-2.301zm9.064-5.851l-3.986 2.301V9.542l3.986-2.301zm1.63.302v4.609L11.731 20v-4.607z");
}

.t_ev7s-sv {
  d: path("M0 0h24v24H0z");
}
</style><g class="ft5dv1b6b"><g clip-path="url(#SVGGJ5CPOeH)"><path class="mumfproca"/><path class="q1q-0sb3i"/></g><defs><clipPath id="SVGGJ5CPOeH"><path class="t_ev7s-sv"/></clipPath></defs></g>`,
		"fallback": "token-branded:bancor-background",
	});
}

export default Component;
