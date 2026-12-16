import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/t_2lkqbxb.css';
import '../../css/j/jnigu6zer.css';
import '../../css/l/l8hs8bgur.css';
import '../../css/q/qwwolqb-w.css';
import '../../css/y/y3if_f36c.css';
import '../../css/f/f4swirbcq.css';
import '../../css/k/khsbjpbqw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="t_2lkqbxb"><path class="jnigu6zer wm-shadow"/><path class="l8hs8bgur"/><path class="qwwolqb-w"/><path class="y3if_f36c"/><path class="f4swirbcq wm-shine"/><path class="khsbjpbqw wm-deco"/></g>`,
		"fallback": "withicons-sticker:calendar-fold",
	});
}

export default Component;
