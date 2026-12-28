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

.sq9m4d0be {
  fill: var(--svg-color--20316b, #20316b);
  d: path("M24 0H0v24h24z");
}

.t_ev7s-sv {
  d: path("M0 0h24v24H0z");
}

.vlmt20bnw {
  fill: var(--svg-color--fff, #fff);
  d: path("M16.664 10.843c.006-.238 0-.867 0-.867l-5.775-1.532v1.778l4 1.04c-.33 4.113-2.257 6.476-5.778 6.96V4.502L7.333 4v16l.95-.048c3.509-.177 7.63-1.795 8.31-8.2c.031-.292.063-.595.07-.909m-1.784-3.03l.453-1.59l-4.444-1.334v1.778z");
}
</style><g class="ft5dv1b6b"><g clip-path="url(#SVGGJ5CPOeH)"><path class="sq9m4d0be"/><path class="vlmt20bnw"/></g><defs><clipPath id="SVGGJ5CPOeH"><path class="t_ev7s-sv"/></clipPath></defs></g>`,
		"fallback": "token-branded:tryb-background",
	});
}

export default Component;
