import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/f/fqk8mibcy.css';
import '../../css/y/yfymn2bvd.css';
import '../../css/v/vngj2mbcz.css';
import '../../css/s/srmszni7e.css';
import '../../css/l/lzcjwrbza.css';
import '../../css/d/dnpn7wbpl.css';
import '../../css/e/e6qcgoi-g.css';
import '../../css/b/b1icwwbmz.css';
import '../../css/u/ubbkvy0rc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGJVk3Ybng" x1="9" x2="15" y1="2.01" y2="22" gradientUnits="userSpaceOnUse"><stop offset="0" class="fqk8mibcy"/><stop offset="1" class="yfymn2bvd"/></linearGradient></defs><path class="vngj2mbcz wm-s"/><path fill="url(#SVGJVk3Ybng)" class="srmszni7e"/><path class="lzcjwrbza wm-a"/><path class="dnpn7wbpl wm-s"/><path class="e6qcgoi-g wm-shine"/><path class="b1icwwbmz wm-shine"/><path class="ubbkvy0rc wm-shine"/></g>`,
		"fallback": "withicons-utsav:copy-plus",
	});
}

export default Component;
