import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/p/pgqql6bua.css';
import '../../css/n/np49-gpai.css';
import '../../css/q/qpkhh7b3c.css';
import '../../css/d/d5we7ybdi.css';
import '../../css/w/w1dlto9fz.css';
import '../../css/y/yyz65k6wk.css';
import '../../css/j/jwyl6ubhs.css';
import '../../css/k/klpbkdb5p.css';
import '../../css/z/zia5tn86j.css';
import '../../css/y/y0mr887bi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><radialGradient id="SVGUUQVLbmu" cx="8.3" cy="6.6" r="23.2" gradientUnits="userSpaceOnUse"><stop offset="0" class="pgqql6bua"/><stop offset=".3" class="pgqql6bua"/><stop offset="1" class="np49-gpai"/></radialGradient><linearGradient id="SVGJzpy2bUo" x1="8" x2="17" y1="6" y2="17" gradientUnits="userSpaceOnUse"><stop offset="0" class="qpkhh7b3c"/><stop offset="1" class="d5we7ybdi"/></linearGradient></defs><path class="w1dlto9fz wm-shadow"/><path fill="url(#SVGUUQVLbmu)" class="wm-k yyz65k6wk"/><path class="jwyl6ubhs wm-shine"/><path stroke="url(#SVGJzpy2bUo)" class="klpbkdb5p wm-a"/><path fill="url(#SVGJzpy2bUo)" class="wm-a zia5tn86j"/><path class="wm-deco y0mr887bi"/></g>`,
		"fallback": "withicons-rangoli:message-circle-warning",
	});
}

export default Component;
