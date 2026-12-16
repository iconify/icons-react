import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/f/fqk8mibcy.css';
import '../../css/y/yfymn2bvd.css';
import '../../css/g/gd5639b_k.css';
import '../../css/o/oa1gkbbge.css';
import '../../css/i/ij2s5dbyc.css';
import '../../css/i/ic_02rblw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGmcRxsr4M" x1="9.25" x2="15.25" y1="1.52" y2="22.5" gradientUnits="userSpaceOnUse"><stop offset="0" class="fqk8mibcy"/><stop offset="1" class="yfymn2bvd"/></linearGradient></defs><path class="gd5639b_k wm-s"/><path fill="url(#SVGmcRxsr4M)" class="oa1gkbbge"/><path class="ij2s5dbyc wm-s"/><path class="ic_02rblw wm-shine"/></g>`,
		"fallback": "withicons-utsav:package-search",
	});
}

export default Component;
