import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/f/fqk8mibcy.css';
import '../../css/y/yfymn2bvd.css';
import '../../css/o/o0ijrtvwn.css';
import '../../css/n/n3kffl7ob.css';
import '../../css/m/mckeqi57l.css';
import '../../css/q/qy9o7qbsz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGdSVONocx" x1="9" x2="15" y1="1.51" y2="22.5" gradientUnits="userSpaceOnUse"><stop offset="0" class="fqk8mibcy"/><stop offset="1" class="yfymn2bvd"/></linearGradient></defs><path fill="url(#SVGdSVONocx)" class="o0ijrtvwn"/><path class="n3kffl7ob wm-shine"/><path class="mckeqi57l wm-shine"/><path class="qy9o7qbsz wm-shine"/></g>`,
		"fallback": "withicons-utsav:map-pin-house",
	});
}

export default Component;
