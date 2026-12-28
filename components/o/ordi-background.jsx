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

.h8g2hyk5t {
  fill: var(--svg-color--fefefe, #fefefe);
  d: path("M24 0H0v24h24z");
}

.lw2s_bccd {
  fill: var(--svg-color--000, #000);
  d: path("M6.733 5.778h3.045v1.778H7.11v4.07l-.444.312v.489l.444.289v3.729h2.667v1.777H6.733l-1.4-1.777v-3.556H4V11.11h1.333V7.556zm10.534 0h-3.045v1.778h2.667v4.07l.444.312v.489l-.444.289v3.729h-2.667v1.777h3.045l1.4-1.777v-3.556H20V11.11h-1.333V7.556z");
}

.s2jkqsbtn {
  fill: var(--svg-color--000, #000);
  fill-rule: evenodd;
  d: path("M12 14.666a2.67 2.67 0 0 0 2.667-2.667a2.666 2.666 0 1 0-2.666 2.667m0-1.334a1.333 1.333 0 1 0 0-2.666a1.333 1.333 0 0 0 0 2.666");
}

.t_ev7s-sv {
  d: path("M0 0h24v24H0z");
}
</style><g class="ft5dv1b6b"><g clip-path="url(#SVGGJ5CPOeH)"><path class="h8g2hyk5t"/><path class="lw2s_bccd"/><path class="s2jkqsbtn"/></g><defs><clipPath id="SVGGJ5CPOeH"><path class="t_ev7s-sv"/></clipPath></defs></g>`,
		"fallback": "token-branded:ordi-background",
	});
}

export default Component;
