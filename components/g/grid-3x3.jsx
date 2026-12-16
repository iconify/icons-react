import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/s/sv0c39bkq.css';
import '../../css/o/ot_1jemuk.css';
import '../../css/w/w3hehxb8u.css';
import '../../css/l/lzc87u_4g.css';
import '../../css/u/uwwy65bpv.css';
import '../../css/w/w2b-39efw.css';
import '../../css/f/fv4rk-y5z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGWIPAFndQ" x1="10" x2="14" y1="2" y2="22" gradientUnits="userSpaceOnUse"><stop offset="0" class="sv0c39bkq"/><stop offset=".4" class="sv0c39bkq"/><stop offset="1" class="ot_1jemuk"/></linearGradient></defs><path class="w3hehxb8u wm-k"/><path fill="url(#SVGWIPAFndQ)" class="lzc87u_4g wm-k"/><path class="uwwy65bpv wm-shadow"/><path class="w2b-39efw wm-shine"/><path class="fv4rk-y5z wm-shine"/></g>`,
		"fallback": "withicons-valentine:grid-3x3",
	});
}

export default Component;
