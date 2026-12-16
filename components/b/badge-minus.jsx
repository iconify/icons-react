import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/p/p5_fqnb0s.css';
import '../../css/s/stui2mbih.css';
import '../../css/z/z4y60jbap.css';
import '../../css/k/k4z5qfbck.css';
import '../../css/v/vc--wpv5i.css';
import '../../css/a/ackqa5buo.css';
import '../../css/a/a0pv33btd.css';
import '../../css/s/so9wnd_tn.css';
import '../../css/f/fbx0nnhme.css';
import '../../css/h/hd31l5bdy.css';
import '../../css/z/z_7qr-wlt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGiEZaocMd" x1="1.01" x2="13.1" y1="1.01" y2="23" gradientUnits="userSpaceOnUse"><stop offset="0" class="p5_fqnb0s"/><stop offset=".42" class="stui2mbih"/><stop offset=".58" class="z4y60jbap"/><stop offset="1" class="k4z5qfbck"/></linearGradient><linearGradient id="SVG23U5kbzO" x1="0" x2="0" y1=".46" y2="5.35" gradientUnits="userSpaceOnUse"><stop offset=".25" class="vc--wpv5i"/><stop offset="1" class="ackqa5buo"/></linearGradient></defs><path class="a0pv33btd"/><path fill="url(#SVGiEZaocMd)" class="so9wnd_tn wm-shine"/><path class="fbx0nnhme wm-deco"/><path fill="url(#SVG23U5kbzO)" class="hd31l5bdy wm-deco"/><path class="wm-deco z_7qr-wlt"/></g>`,
		"fallback": "withicons-christmas:badge-minus",
	});
}

export default Component;
