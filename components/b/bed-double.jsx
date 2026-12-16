import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/f/fqk8mibcy.css';
import '../../css/y/yfymn2bvd.css';
import '../../css/g/gajwrjd_s.css';
import '../../css/c/cbt-qv6jz.css';
import '../../css/o/out94ld6e.css';
import '../../css/y/ydde9iutt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVG5g8hdcwh" x1="9" x2="15" y1="2.5" y2="21" gradientUnits="userSpaceOnUse"><stop offset="0" class="fqk8mibcy"/><stop offset="1" class="yfymn2bvd"/></linearGradient></defs><path fill="url(#SVG5g8hdcwh)" class="gajwrjd_s"/><path class="cbt-qv6jz wm-shine"/><path class="out94ld6e wm-shine"/><path class="wm-shine ydde9iutt"/></g>`,
		"fallback": "withicons-utsav:bed-double",
	});
}

export default Component;
