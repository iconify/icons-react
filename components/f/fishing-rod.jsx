import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/m/m7b3m4blq.css';
import '../../css/t/tpe61zbnm.css';
import '../../css/i/i7jq6qbvv.css';
import '../../css/n/nmc154biw.css';
import '../../css/t/tnthigb2u.css';
import '../../css/n/np3pxs9ca.css';
import '../../css/b/b4w4xkksw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGH18NSd2y" x1="2" x2="20.5" y1="2.51" y2="21.99" gradientUnits="userSpaceOnUse"><stop offset="0" class="m7b3m4blq"/><stop offset=".28" class="tpe61zbnm"/><stop offset=".5" class="m7b3m4blq"/><stop offset=".78" class="i7jq6qbvv"/><stop offset="1" class="m7b3m4blq"/></linearGradient></defs><path fill="url(#SVGH18NSd2y)" class="nmc154biw wm-k"/><path class="tnthigb2u wm-a"/><path class="np3pxs9ca wm-shine"/><path class="b4w4xkksw wm-shine"/></g>`,
		"fallback": "withicons-lunar:fishing-rod",
	});
}

export default Component;
