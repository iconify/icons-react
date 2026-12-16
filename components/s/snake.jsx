import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/f/fqk8mibcy.css';
import '../../css/y/yfymn2bvd.css';
import '../../css/o/ovq5jn3sn.css';
import '../../css/q/qwukk6bsk.css';
import '../../css/t/t08cjtbwz.css';
import '../../css/x/xn-hjengw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGXHklweCW" x1="8.25" x2="14.25" y1="1.45" y2="21.25" gradientUnits="userSpaceOnUse"><stop offset="0" class="fqk8mibcy"/><stop offset="1" class="yfymn2bvd"/></linearGradient></defs><path fill="url(#SVGXHklweCW)" class="ovq5jn3sn"/><path class="qwukk6bsk wm-shine"/><path class="t08cjtbwz wm-shine"/><path class="wm-shine xn-hjengw"/></g>`,
		"fallback": "withicons-utsav:snake",
	});
}

export default Component;
