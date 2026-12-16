import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/m/m7b3m4blq.css';
import '../../css/t/tpe61zbnm.css';
import '../../css/i/i7jq6qbvv.css';
import '../../css/r/r1ag4jb1c.css';
import '../../css/c/cpaul4yhq.css';
import '../../css/w/wgxphabyt.css';
import '../../css/z/zxlgznbzd.css';
import '../../css/k/kp8scxb5t.css';
import '../../css/p/pe2e9nbpq.css';
import '../../css/b/balpnxcpm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGTH6WebLO" x1="1" x2="22.99" y1="2" y2="22" gradientUnits="userSpaceOnUse"><stop offset="0" class="m7b3m4blq"/><stop offset=".28" class="tpe61zbnm"/><stop offset=".5" class="m7b3m4blq"/><stop offset=".78" class="i7jq6qbvv"/><stop offset="1" class="m7b3m4blq"/></linearGradient></defs><path fill="url(#SVGTH6WebLO)" class="r1ag4jb1c wm-k"/><path class="cpaul4yhq wm-a"/><path stroke="url(#SVGTH6WebLO)" class="wgxphabyt wm-s"/><path class="wm-shine zxlgznbzd"/><path class="kp8scxb5t wm-shine"/><path class="pe2e9nbpq wm-shine"/><path class="balpnxcpm wm-shine"/></g>`,
		"fallback": "withicons-lunar:door-lock",
	});
}

export default Component;
