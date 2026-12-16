import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/s/sv0c39bkq.css';
import '../../css/o/ot_1jemuk.css';
import '../../css/s/s2dsjvbkb.css';
import '../../css/p/p2smfxc9g.css';
import '../../css/l/l4rf0lv9u.css';
import '../../css/c/c2rxpcc6u.css';
import '../../css/u/ul_z80-nq.css';
import '../../css/e/ea_ntabxn.css';
import '../../css/s/sl0fzwb7s.css';
import '../../css/s/sk7t-l6ch.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGaNfKLbyi" x1="9.75" x2="13.75" y1="2.76" y2="22" gradientUnits="userSpaceOnUse"><stop offset="0" class="sv0c39bkq"/><stop offset=".4" class="sv0c39bkq"/><stop offset="1" class="ot_1jemuk"/></linearGradient></defs><path class="s2dsjvbkb wm-k"/><path class="p2smfxc9g wm-s"/><path class="l4rf0lv9u wm-deco"/><path fill="url(#SVGaNfKLbyi)" class="c2rxpcc6u wm-k"/><path class="ul_z80-nq wm-s"/><path class="ea_ntabxn wm-shadow"/><path class="sl0fzwb7s wm-shine"/><path class="sk7t-l6ch wm-shine"/></g>`,
		"fallback": "withicons-valentine:user-round-check",
	});
}

export default Component;
