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

.i4ly6mbjt {
  stop-color: var(--svg-color--0a68f4, #0a68f4);
}

.ipenwjb2m {
  stop-color: var(--svg-color--3dffb9, #3dffb9);
}

.r4i437pya {
  d: path("M24 0H0v24h24z");
}

.t_ev7s-sv {
  d: path("M0 0h24v24H0z");
}

.vxl_9lbrr {
  fill: var(--svg-color--fff, #fff);
  d: path("M14.372 4H9.628a4.304 4.304 0 0 0-4.249 4.359V20h2.759V8.359c0-.993.513-1.6 1.49-1.6h4.744c.977 0 1.49.601 1.49 1.6V20h2.759V8.359A4.303 4.303 0 0 0 14.372 4");
}
</style><g class="ft5dv1b6b"><g clip-path="url(#SVGGJ5CPOeH)"><path fill="url(#SVGs6LnCbDO)" class="r4i437pya"/><path class="vxl_9lbrr"/></g><defs><linearGradient id="SVGs6LnCbDO" x1="7.007" x2="20.033" y1="9.749" y2="17.043" gradientUnits="userSpaceOnUse"><stop class="i4ly6mbjt"/><stop offset="1" class="ipenwjb2m"/></linearGradient><clipPath id="SVGGJ5CPOeH"><path class="t_ev7s-sv"/></clipPath></defs></g>`,
		"fallback": "token-branded:ptu-background",
	});
}

export default Component;
