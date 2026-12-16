import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/s/sv0c39bkq.css';
import '../../css/o/ot_1jemuk.css';
import '../../css/f/fq8p4acbp.css';
import '../../css/n/n9np99bbg.css';
import '../../css/v/vw0xjgb7s.css';
import '../../css/q/q_-0ed1-k.css';
import '../../css/e/e-rtazers.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGWIPAFndQ" x1="10" x2="14" y1="2" y2="22" gradientUnits="userSpaceOnUse"><stop offset="0" class="sv0c39bkq"/><stop offset=".4" class="sv0c39bkq"/><stop offset="1" class="ot_1jemuk"/></linearGradient></defs><path class="fq8p4acbp wm-k"/><path fill="url(#SVGWIPAFndQ)" class="n9np99bbg wm-k"/><path class="vw0xjgb7s wm-shadow"/><path class="q_-0ed1-k wm-shine"/><path class="e-rtazers wm-shine"/></g>`,
		"fallback": "withicons-valentine:chart-treemap",
	});
}

export default Component;
