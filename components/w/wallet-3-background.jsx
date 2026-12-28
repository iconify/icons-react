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

.qrks0gjlh {
  fill: var(--svg-color--fff, #fff);
  d: path("M17.53 4H20v16H4v-5.172l10.502 2.987a.507.507 0 0 0 .646-.486l.026-6.218a.507.507 0 0 1 .684-.473l2.291.852a.507.507 0 0 0 .675-.568z");
}

.t_6yxgb6t {
  fill: var(--svg-color--6286ff, #6286ff);
  d: path("M24 0H0v24h24z");
}

.t_ev7s-sv {
  d: path("M0 0h24v24H0z");
}

.zgd6i_pis {
  fill: var(--svg-color--fff, #fff);
  d: path("M16.92 4H4v4.545l7.635 3.776a.508.508 0 0 0 .718-.337l.761-3.193a.507.507 0 0 1 .642-.367l3.033.926a.507.507 0 0 0 .652-.54z");
}
</style><g class="ft5dv1b6b"><g clip-path="url(#SVGGJ5CPOeH)"><path class="t_6yxgb6t"/><path class="qrks0gjlh"/><path class="zgd6i_pis"/></g><defs><clipPath id="SVGGJ5CPOeH"><path class="t_ev7s-sv"/></clipPath></defs></g>`,
		"fallback": "token-branded:wallet-3-background",
	});
}

export default Component;
