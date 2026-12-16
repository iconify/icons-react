import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/s/sv0c39bkq.css';
import '../../css/o/ot_1jemuk.css';
import '../../css/x/xbb6xrbtp.css';
import '../../css/u/ug-9hqd7t.css';
import '../../css/j/jfl68pgzo.css';
import '../../css/m/mtxrk0a3v.css';
import '../../css/n/n7rm0cczc.css';
import '../../css/m/mcitmkbwr.css';
import '../../css/j/jgvki0bzg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGC9F4JexQ" x1="10.01" x2="14.01" y1="1.52" y2="21.26" gradientUnits="userSpaceOnUse"><stop offset="0" class="sv0c39bkq"/><stop offset=".4" class="sv0c39bkq"/><stop offset="1" class="ot_1jemuk"/></linearGradient></defs><path class="wm-k xbb6xrbtp"/><path class="ug-9hqd7t wm-deco"/><path class="jfl68pgzo wm-k"/><path fill="url(#SVGC9F4JexQ)" class="mtxrk0a3v wm-k"/><path class="n7rm0cczc wm-shadow"/><path class="mcitmkbwr wm-shine"/><path class="jgvki0bzg wm-shine"/></g>`,
		"fallback": "withicons-valentine:lungs",
	});
}

export default Component;
