import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/s/sv0c39bkq.css';
import '../../css/o/ot_1jemuk.css';
import '../../css/h/h2nbdobgk.css';
import '../../css/a/af409ruki.css';
import '../../css/c/ckaojac5p.css';
import '../../css/x/xmos61b8r.css';
import '../../css/p/pjbbvqb4s.css';
import '../../css/p/p4oeiho6x.css';
import '../../css/y/yyg2cbcvi.css';
import '../../css/c/cly1n0v0g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGg1QAfeZD" x1="10" x2="14" y1="3.02" y2="22" gradientUnits="userSpaceOnUse"><stop offset="0" class="sv0c39bkq"/><stop offset=".4" class="sv0c39bkq"/><stop offset="1" class="ot_1jemuk"/></linearGradient></defs><path class="h2nbdobgk wm-k"/><path class="af409ruki wm-a"/><path class="ckaojac5p wm-deco"/><path fill="url(#SVGg1QAfeZD)" class="wm-k xmos61b8r"/><path class="pjbbvqb4s wm-a"/><path class="p4oeiho6x wm-shadow"/><path class="wm-shine yyg2cbcvi"/><path class="cly1n0v0g wm-shine"/></g>`,
		"fallback": "withicons-valentine:dolphin",
	});
}

export default Component;
