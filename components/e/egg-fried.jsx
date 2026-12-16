import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/f/fqk8mibcy.css';
import '../../css/y/yfymn2bvd.css';
import '../../css/l/l34egmt3e.css';
import '../../css/k/k1sccrb2l.css';
import '../../css/i/i4x0u3xak.css';
import '../../css/h/hu9q4rbyk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGH5w9gdtE" x1="8.98" x2="14.98" y1="2.01" y2="22.17" gradientUnits="userSpaceOnUse"><stop offset="0" class="fqk8mibcy"/><stop offset="1" class="yfymn2bvd"/></linearGradient></defs><path fill="url(#SVGH5w9gdtE)" class="l34egmt3e"/><path class="k1sccrb2l wm-shine"/><path class="i4x0u3xak wm-shine"/><path class="hu9q4rbyk wm-shine"/></g>`,
		"fallback": "withicons-utsav:egg-fried",
	});
}

export default Component;
