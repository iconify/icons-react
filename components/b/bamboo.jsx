import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/p/pgqql6bua.css';
import '../../css/n/np49-gpai.css';
import '../../css/q/qpkhh7b3c.css';
import '../../css/d/d5we7ybdi.css';
import '../../css/m/mlb1pac2p.css';
import '../../css/v/v3pk0ov-d.css';
import '../../css/h/hnwmd8bpx.css';
import '../../css/f/fegw3q7xs.css';
import '../../css/i/ibhtogbyg.css';
import '../../css/b/bpozlo1ak.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><radialGradient id="SVGGWM9FFkV" cx="8" cy="6" r="18" gradientUnits="userSpaceOnUse"><stop offset="0" class="pgqql6bua"/><stop offset=".3" class="pgqql6bua"/><stop offset="1" class="np49-gpai"/></radialGradient><linearGradient id="SVGdZTZucrH" x1="3" x2="21" y1="5" y2="16" gradientUnits="userSpaceOnUse"><stop offset="0" class="qpkhh7b3c"/><stop offset="1" class="d5we7ybdi"/></linearGradient></defs><path class="mlb1pac2p wm-shadow"/><path fill="url(#SVGdZTZucrH)" class="v3pk0ov-d wm-a"/><path fill="url(#SVGGWM9FFkV)" class="hnwmd8bpx wm-k"/><path class="fegw3q7xs wm-k"/><path class="ibhtogbyg wm-k"/><path class="bpozlo1ak wm-shine"/></g>`,
		"fallback": "withicons-rangoli:bamboo",
	});
}

export default Component;
