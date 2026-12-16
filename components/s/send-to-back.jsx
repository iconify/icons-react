import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/s/sv0c39bkq.css';
import '../../css/o/ot_1jemuk.css';
import '../../css/y/yw_fq-hcj.css';
import '../../css/x/xiisyqb5h.css';
import '../../css/d/dtij09djq.css';
import '../../css/k/kabl90btz.css';
import '../../css/e/em2dsbxma.css';
import '../../css/b/beimr4bgr.css';
import '../../css/g/g8-5c_i7s.css';
import '../../css/w/w7ghj-bmq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGVrovHdJb" x1="9.99" x2="13.99" y1="2" y2="21.99" gradientUnits="userSpaceOnUse"><stop offset="0" class="sv0c39bkq"/><stop offset=".4" class="sv0c39bkq"/><stop offset="1" class="ot_1jemuk"/></linearGradient></defs><path class="wm-k yw_fq-hcj"/><path class="wm-a xiisyqb5h"/><path class="dtij09djq wm-deco"/><path fill="url(#SVGVrovHdJb)" class="kabl90btz wm-k"/><path class="em2dsbxma wm-a"/><path class="beimr4bgr wm-shadow"/><path class="g8-5c_i7s wm-shine"/><path class="w7ghj-bmq wm-shine"/></g>`,
		"fallback": "withicons-valentine:send-to-back",
	});
}

export default Component;
