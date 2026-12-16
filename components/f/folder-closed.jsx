import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/f/fqk8mibcy.css';
import '../../css/y/yfymn2bvd.css';
import '../../css/l/li33qbcvy.css';
import '../../css/y/ywslddpsv.css';
import '../../css/s/su2tcjbdj.css';
import '../../css/k/kbx14bc_h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGaYIv2cTY" x1="9" x2="15" y1="4" y2="21" gradientUnits="userSpaceOnUse"><stop offset="0" class="fqk8mibcy"/><stop offset="1" class="yfymn2bvd"/></linearGradient></defs><path fill="url(#SVGaYIv2cTY)" class="li33qbcvy"/><path class="wm-shine ywslddpsv"/><path class="su2tcjbdj wm-shine"/><path class="kbx14bc_h wm-shine"/></g>`,
		"fallback": "withicons-utsav:folder-closed",
	});
}

export default Component;
