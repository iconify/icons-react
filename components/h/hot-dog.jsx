import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/s/sv0c39bkq.css';
import '../../css/o/ot_1jemuk.css';
import '../../css/c/cd_tq_x7i.css';
import '../../css/d/dx0o99b9w.css';
import '../../css/n/nwvyb4bre.css';
import '../../css/d/dyxxzpd9a.css';
import '../../css/m/miw0iwbgl.css';
import '../../css/j/jef4zvbmw.css';
import '../../css/r/r6og8w7bq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGLZNKccKB" x1="9.41" x2="13.41" y1="3.69" y2="20.29" gradientUnits="userSpaceOnUse"><stop offset="0" class="sv0c39bkq"/><stop offset=".4" class="sv0c39bkq"/><stop offset="1" class="ot_1jemuk"/></linearGradient></defs><path class="cd_tq_x7i wm-k"/><path class="dx0o99b9w wm-a"/><path class="nwvyb4bre wm-deco"/><path fill="url(#SVGLZNKccKB)" class="dyxxzpd9a wm-k"/><path class="miw0iwbgl wm-a"/><path class="jef4zvbmw wm-shadow"/><path class="r6og8w7bq wm-shine"/></g>`,
		"fallback": "withicons-valentine:hot-dog",
	});
}

export default Component;
