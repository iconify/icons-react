import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/s/sv0c39bkq.css';
import '../../css/o/ot_1jemuk.css';
import '../../css/q/qqirxidpe.css';
import '../../css/k/kz56b4fcv.css';
import '../../css/l/lvjxorb3f.css';
import '../../css/g/gno6k-sop.css';
import '../../css/u/uyjaz4c0v.css';
import '../../css/a/aiu2s2bza.css';
import '../../css/n/njbvlpbbt.css';
import '../../css/d/dhi2klbrr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGnbX1FbNj" x1="9.99" x2="13.99" y1="1.52" y2="22.5" gradientUnits="userSpaceOnUse"><stop offset="0" class="sv0c39bkq"/><stop offset=".4" class="sv0c39bkq"/><stop offset="1" class="ot_1jemuk"/></linearGradient></defs><path class="qqirxidpe wm-k"/><path class="kz56b4fcv wm-s"/><path class="lvjxorb3f wm-deco"/><path fill="url(#SVGnbX1FbNj)" class="gno6k-sop wm-k"/><path class="uyjaz4c0v wm-s"/><path class="aiu2s2bza wm-shadow"/><path class="njbvlpbbt wm-shine"/><path class="dhi2klbrr wm-shine"/></g>`,
		"fallback": "withicons-valentine:clock-plus",
	});
}

export default Component;
