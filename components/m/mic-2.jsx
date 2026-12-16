import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/s/sv0c39bkq.css';
import '../../css/o/ot_1jemuk.css';
import '../../css/p/pfuljij9w.css';
import '../../css/e/ey8p41b9j.css';
import '../../css/y/ykvj-pbyz.css';
import '../../css/b/b81uh5chi.css';
import '../../css/y/y5dqlpbrs.css';
import '../../css/z/zdhvri-pl.css';
import '../../css/v/vs9alp-2d.css';
import '../../css/v/vpa1k2bbz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGhddwvdtD" x1="10.01" x2="14.01" y1="1.52" y2="21.5" gradientUnits="userSpaceOnUse"><stop offset="0" class="sv0c39bkq"/><stop offset=".4" class="sv0c39bkq"/><stop offset="1" class="ot_1jemuk"/></linearGradient></defs><path class="pfuljij9w wm-k"/><path class="ey8p41b9j wm-a"/><path class="wm-deco ykvj-pbyz"/><path fill="url(#SVGhddwvdtD)" class="b81uh5chi wm-k"/><path class="wm-a y5dqlpbrs"/><path class="wm-shadow zdhvri-pl"/><path class="vs9alp-2d wm-shine"/><path class="vpa1k2bbz wm-shine"/></g>`,
		"fallback": "withicons-valentine:mic-2",
	});
}

export default Component;
