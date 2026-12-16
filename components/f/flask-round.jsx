import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/f/fqk8mibcy.css';
import '../../css/y/yfymn2bvd.css';
import '../../css/i/i-a5i4x_i.css';
import '../../css/f/f1kn4w3aa.css';
import '../../css/n/nw3ib9bvs.css';
import '../../css/j/jpedxmehl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGjVFOYVni" x1="9" x2="15" y1="2" y2="22.48" gradientUnits="userSpaceOnUse"><stop offset="0" class="fqk8mibcy"/><stop offset="1" class="yfymn2bvd"/></linearGradient></defs><path fill="url(#SVGjVFOYVni)" class="i-a5i4x_i"/><path class="f1kn4w3aa wm-shine"/><path class="nw3ib9bvs wm-shine"/><path class="jpedxmehl wm-shine"/></g>`,
		"fallback": "withicons-utsav:flask-round",
	});
}

export default Component;
