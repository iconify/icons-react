import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/f/fqk8mibcy.css';
import '../../css/y/yfymn2bvd.css';
import '../../css/g/g0p5xwbxw.css';
import '../../css/p/p3_bxct8t.css';
import '../../css/n/nby-4zsrg.css';
import '../../css/w/w3by-1bwx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGi7eSIcJi" x1="9.01" x2="15.01" y1="3.5" y2="20.5" gradientUnits="userSpaceOnUse"><stop offset="0" class="fqk8mibcy"/><stop offset="1" class="yfymn2bvd"/></linearGradient></defs><path fill="url(#SVGi7eSIcJi)" class="g0p5xwbxw"/><path class="p3_bxct8t wm-shine"/><path class="nby-4zsrg wm-shine"/><path class="w3by-1bwx wm-shine"/></g>`,
		"fallback": "withicons-utsav:postcard",
	});
}

export default Component;
