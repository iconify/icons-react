import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/f/fqk8mibcy.css';
import '../../css/y/yfymn2bvd.css';
import '../../css/k/kv-cn_gpk.css';
import '../../css/a/a22d_t6di.css';
import '../../css/u/ukyujc5fb.css';
import '../../css/m/m8j-czb9s.css';
import '../../css/r/r_qslzbhb.css';
import '../../css/n/n3b4tf01u.css';
import '../../css/w/w2n3b6bta.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGqqU1fFJV" x1="9.01" x2="15.01" y1="2.01" y2="22" gradientUnits="userSpaceOnUse"><stop offset="0" class="fqk8mibcy"/><stop offset="1" class="yfymn2bvd"/></linearGradient></defs><path fill="url(#SVGqqU1fFJV)" class="kv-cn_gpk"/><path class="a22d_t6di wm-a"/><path class="ukyujc5fb wm-shine"/><path class="m8j-czb9s wm-shine"/><path class="r_qslzbhb wm-shine"/><path class="n3b4tf01u wm-shine"/><path class="w2n3b6bta wm-shine"/></g>`,
		"fallback": "withicons-utsav:calendar-fold",
	});
}

export default Component;
