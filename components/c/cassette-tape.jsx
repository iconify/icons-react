import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/s/sv0c39bkq.css';
import '../../css/o/ot_1jemuk.css';
import '../../css/l/ljz861rfm.css';
import '../../css/d/dij5job4l.css';
import '../../css/s/s8hav7qeq.css';
import '../../css/s/s8a5nf9me.css';
import '../../css/p/pk6redcxb.css';
import '../../css/w/w94m-7b8k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGUdsh5bGJ" x1="10.01" x2="14.01" y1="3" y2="21" gradientUnits="userSpaceOnUse"><stop offset="0" class="sv0c39bkq"/><stop offset=".4" class="sv0c39bkq"/><stop offset="1" class="ot_1jemuk"/></linearGradient></defs><path class="ljz861rfm wm-k"/><path class="dij5job4l wm-k"/><path fill="url(#SVGUdsh5bGJ)" class="s8hav7qeq wm-k"/><path class="s8a5nf9me wm-shadow"/><path class="pk6redcxb wm-shine"/><path class="w94m-7b8k wm-shine"/></g>`,
		"fallback": "withicons-valentine:cassette-tape",
	});
}

export default Component;
