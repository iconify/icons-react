import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/f/fqk8mibcy.css';
import '../../css/y/yfymn2bvd.css';
import '../../css/l/ltwk4ib6x.css';
import '../../css/v/vi3bkpblp.css';
import '../../css/s/stvlg0b7k.css';
import '../../css/m/m2xxaebxc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVG9Rd0vb7z" x1="9" x2="15" y1="1.5" y2="22.5" gradientUnits="userSpaceOnUse"><stop offset="0" class="fqk8mibcy"/><stop offset="1" class="yfymn2bvd"/></linearGradient></defs><path fill="url(#SVG9Rd0vb7z)" class="ltwk4ib6x"/><path class="vi3bkpblp wm-shine"/><path class="stvlg0b7k wm-shine"/><path class="m2xxaebxc wm-shine"/></g>`,
		"fallback": "withicons-utsav:smartphone-lock",
	});
}

export default Component;
