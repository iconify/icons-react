import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/f/fqk8mibcy.css';
import '../../css/y/yfymn2bvd.css';
import '../../css/b/bj_-2sbla.css';
import '../../css/g/gi1wsq09w.css';
import '../../css/p/pqq_m9bqe.css';
import '../../css/w/w6bihjoce.css';
import '../../css/l/lv4d7ybfn.css';
import '../../css/j/j72-rqzzj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGBsRmKeFE" x1="9" x2="15" y1="4.5" y2="21.5" gradientUnits="userSpaceOnUse"><stop offset="0" class="fqk8mibcy"/><stop offset="1" class="yfymn2bvd"/></linearGradient></defs><path fill="url(#SVGBsRmKeFE)" class="bj_-2sbla"/><path class="gi1wsq09w wm-shine"/><path class="pqq_m9bqe wm-shine"/><path class="w6bihjoce wm-shine"/><path class="lv4d7ybfn wm-shine"/><path class="j72-rqzzj wm-shine"/></g>`,
		"fallback": "withicons-utsav:wallet-minimal",
	});
}

export default Component;
