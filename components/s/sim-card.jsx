import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/t/t5mrk6mkb.css';
import '../../css/b/bmvlsf21d.css';
import '../../css/p/pnjr8_b7e.css';
import '../../css/s/stui2mbih.css';
import '../../css/v/vkghwac4g.css';
import '../../css/a/a937s988w.css';
import '../../css/w/w900bcb-w.css';
import '../../css/p/pk_b1-b-m.css';
import '../../css/g/g-ib8u_jp.css';
import '../../css/o/orbkcib3a.css';
import '../../css/d/dy-wiebse.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGYzsPPdcJ" x1="0" x2="0" y1="-38.35" y2="81.65" gradientUnits="userSpaceOnUse"><stop offset="0" class="t5mrk6mkb"/><stop offset="1" class="bmvlsf21d"/></linearGradient><linearGradient id="SVGh2ETRcfw" x1="4.1" x2="19.9" y1="1.6" y2="22.4" gradientUnits="userSpaceOnUse"><stop offset="0" class="pnjr8_b7e"/><stop offset=".5" class="stui2mbih"/><stop offset=".5" class="vkghwac4g"/><stop offset="1" class="a937s988w"/></linearGradient></defs><path fill="url(#SVGYzsPPdcJ)" class="w900bcb-w wm-shadow"/><path class="pk_b1-b-m wm-k"/><path fill="url(#SVGh2ETRcfw)" class="g-ib8u_jp wm-k"/><path class="orbkcib3a wm-k"/><path class="dy-wiebse wm-a"/></g>`,
		"fallback": "withicons-suite:sim-card",
	});
}

export default Component;
