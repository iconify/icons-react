import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/f/fqk8mibcy.css';
import '../../css/y/yfymn2bvd.css';
import '../../css/d/d55hmtszd.css';
import '../../css/a/aprxfgvvz.css';
import '../../css/r/ruq-a2buv.css';
import '../../css/r/rlv-q6bez.css';
import '../../css/s/sy00k21as.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGhO4CRdzd" x1="8.5" x2="14.5" y1="1.51" y2="22.5" gradientUnits="userSpaceOnUse"><stop offset="0" class="fqk8mibcy"/><stop offset="1" class="yfymn2bvd"/></linearGradient></defs><path class="d55hmtszd wm-s"/><path fill="url(#SVGhO4CRdzd)" class="aprxfgvvz"/><path class="ruq-a2buv wm-a"/><path class="rlv-q6bez wm-s"/><path class="sy00k21as wm-shine"/></g>`,
		"fallback": "withicons-utsav:shopping-cart-x",
	});
}

export default Component;
