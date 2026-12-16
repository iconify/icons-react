import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/s/sv0c39bkq.css';
import '../../css/o/ot_1jemuk.css';
import '../../css/h/h93la7ynt.css';
import '../../css/l/lxdo7bb7d.css';
import '../../css/r/r5j-shbjd.css';
import '../../css/m/mbol75_jy.css';
import '../../css/k/k8j72fbza.css';
import '../../css/u/u2qly5uhg.css';
import '../../css/t/tr94reg2s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGhp5nddAx" x1="9.62" x2="13.62" y1="1.51" y2="21.49" gradientUnits="userSpaceOnUse"><stop offset="0" class="sv0c39bkq"/><stop offset=".4" class="sv0c39bkq"/><stop offset="1" class="ot_1jemuk"/></linearGradient></defs><path class="h93la7ynt wm-k"/><path class="lxdo7bb7d wm-deco"/><path class="r5j-shbjd wm-k"/><path fill="url(#SVGhp5nddAx)" class="mbol75_jy wm-k"/><path class="k8j72fbza wm-shadow"/><path class="u2qly5uhg wm-shine"/><path class="tr94reg2s wm-shine"/></g>`,
		"fallback": "withicons-valentine:squirrel",
	});
}

export default Component;
