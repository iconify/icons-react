import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/p/p5_fqnb0s.css';
import '../../css/s/stui2mbih.css';
import '../../css/z/z4y60jbap.css';
import '../../css/k/k4z5qfbck.css';
import '../../css/v/vc--wpv5i.css';
import '../../css/a/ackqa5buo.css';
import '../../css/c/ci6h2x1py.css';
import '../../css/a/a94t9_pnj.css';
import '../../css/n/n-2d2ybdt.css';
import '../../css/e/ev6u6ja7l.css';
import '../../css/s/sch0nobvn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGiEZaocMd" x1="1.01" x2="13.1" y1="1.01" y2="23" gradientUnits="userSpaceOnUse"><stop offset="0" class="p5_fqnb0s"/><stop offset=".42" class="stui2mbih"/><stop offset=".58" class="z4y60jbap"/><stop offset="1" class="k4z5qfbck"/></linearGradient><linearGradient id="SVGb2bWmc7D" x1="0" x2="0" y1=".46" y2="4.96" gradientUnits="userSpaceOnUse"><stop offset=".25" class="vc--wpv5i"/><stop offset="1" class="ackqa5buo"/></linearGradient></defs><path class="ci6h2x1py"/><path fill="url(#SVGiEZaocMd)" class="a94t9_pnj wm-shine"/><path class="n-2d2ybdt wm-deco"/><path fill="url(#SVGb2bWmc7D)" class="ev6u6ja7l wm-deco"/><path class="sch0nobvn wm-deco"/></g>`,
		"fallback": "withicons-christmas:badge-plus",
	});
}

export default Component;
