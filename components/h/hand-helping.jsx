import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/s/sv0c39bkq.css';
import '../../css/o/ot_1jemuk.css';
import '../../css/z/z5u1nubvj.css';
import '../../css/g/g_pr0nbts.css';
import '../../css/j/jirqnqbaz.css';
import '../../css/t/tr4hxybhw.css';
import '../../css/h/ht19tbcjh.css';
import '../../css/t/tjws2jbif.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGzYcsFbYz" x1="9.94" x2="13.94" y1="8" y2="21" gradientUnits="userSpaceOnUse"><stop offset="0" class="sv0c39bkq"/><stop offset=".4" class="sv0c39bkq"/><stop offset="1" class="ot_1jemuk"/></linearGradient></defs><path class="wm-k z5u1nubvj"/><path class="g_pr0nbts wm-deco"/><path fill="url(#SVGzYcsFbYz)" class="jirqnqbaz wm-k"/><path class="tr4hxybhw wm-shadow"/><path class="ht19tbcjh wm-shine"/><path class="tjws2jbif wm-shine"/></g>`,
		"fallback": "withicons-valentine:hand-helping",
	});
}

export default Component;
