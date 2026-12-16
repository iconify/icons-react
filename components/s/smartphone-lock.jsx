import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/n/nsr763bym.css';
import '../../css/m/m6e684bgg.css';
import '../../css/p/pwj-8hbdi.css';
import '../../css/j/j4kcf9h-d.css';
import '../../css/g/gfjky4bgz.css';
import '../../css/b/b1m4-huek.css';
import '../../css/v/vmuu9xbfp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="nsr763bym wm-k"/><path class="m6e684bgg wm-deco"/><path class="pwj-8hbdi wm-k"/><path class="j4kcf9h-d wm-k"/><path class="gfjky4bgz wm-shadow"/><path class="b1m4-huek wm-shine"/><path class="vmuu9xbfp wm-shine"/></g>`,
		"fallback": "withicons-valentine:smartphone-lock",
	});
}

export default Component;
