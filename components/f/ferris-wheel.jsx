import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/p/p5_fqnb0s.css';
import '../../css/s/stui2mbih.css';
import '../../css/z/z4y60jbap.css';
import '../../css/k/k4z5qfbck.css';
import '../../css/v/vc--wpv5i.css';
import '../../css/a/ackqa5buo.css';
import '../../css/z/zr52093tc.css';
import '../../css/q/qiwvgib5p.css';
import '../../css/q/q32_bvbwk.css';
import '../../css/h/h-eanqbxd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGUZQJ5Q1u" x1="3.5" x2="12.85" y1="1.03" y2="22.5" gradientUnits="userSpaceOnUse"><stop offset="0" class="p5_fqnb0s"/><stop offset=".42" class="stui2mbih"/><stop offset=".58" class="z4y60jbap"/><stop offset="1" class="k4z5qfbck"/></linearGradient><linearGradient id="SVGh70qUbsI" x1="0" x2="0" y1=".45" y2="3.89" gradientUnits="userSpaceOnUse"><stop offset=".25" class="vc--wpv5i"/><stop offset="1" class="ackqa5buo"/></linearGradient></defs><path class="zr52093tc"/><path fill="url(#SVGUZQJ5Q1u)" class="qiwvgib5p wm-shine"/><path class="q32_bvbwk wm-deco"/><path fill="url(#SVGh70qUbsI)" class="h-eanqbxd wm-deco"/></g>`,
		"fallback": "withicons-christmas:ferris-wheel",
	});
}

export default Component;
