import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/t/t5mrk6mkb.css';
import '../../css/b/bmvlsf21d.css';
import '../../css/p/pnjr8_b7e.css';
import '../../css/s/stui2mbih.css';
import '../../css/v/vkghwac4g.css';
import '../../css/a/a937s988w.css';
import '../../css/b/b1tw3r-ga.css';
import '../../css/q/qhrrxsa5u.css';
import '../../css/v/vp-2cpblx.css';
import '../../css/m/mxb1febqj.css';
import '../../css/s/szol9ltjl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGfEcgFb0c" x1="0" x2="0" y1="-38.55" y2="81.45" gradientUnits="userSpaceOnUse"><stop offset="0" class="t5mrk6mkb"/><stop offset="1" class="bmvlsf21d"/></linearGradient><linearGradient id="SVGsKU9ddGA" x1="5.1" x2="18.9" y1="1.6" y2="22.4" gradientUnits="userSpaceOnUse"><stop offset="0" class="pnjr8_b7e"/><stop offset=".5" class="stui2mbih"/><stop offset=".5" class="vkghwac4g"/><stop offset="1" class="a937s988w"/></linearGradient></defs><path fill="url(#SVGfEcgFb0c)" class="b1tw3r-ga wm-shadow"/><path class="qhrrxsa5u wm-k"/><path fill="url(#SVGsKU9ddGA)" class="vp-2cpblx wm-k"/><path class="mxb1febqj wm-k"/><path class="szol9ltjl wm-a"/></g>`,
		"fallback": "withicons-suite:smartphone-lock",
	});
}

export default Component;
