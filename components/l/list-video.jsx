import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/f/fqk8mibcy.css';
import '../../css/y/yfymn2bvd.css';
import '../../css/y/yw4bu3ysa.css';
import '../../css/a/ay__o2bsy.css';
import '../../css/v/v4e4vrbez.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGXKV3Hchd" x1="9.03" x2="15.03" y1="4.5" y2="19.89" gradientUnits="userSpaceOnUse"><stop offset="0" class="fqk8mibcy"/><stop offset="1" class="yfymn2bvd"/></linearGradient></defs><path fill="url(#SVGXKV3Hchd)" class="yw4bu3ysa"/><path class="ay__o2bsy wm-a"/><path class="v4e4vrbez wm-shine"/></g>`,
		"fallback": "withicons-utsav:list-video",
	});
}

export default Component;
