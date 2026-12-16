import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/q/qe4aygb1k.css';
import '../../css/q/qh98ogdsw.css';
import '../../css/o/o0b2wpb4n.css';
import '../../css/u/uol2t9bvu.css';
import '../../css/u/uudzidbuk.css';
import '../../css/i/in7ha9bup.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="qe4aygb1k wm-shadow"/><path class="qh98ogdsw"/><path class="o0b2wpb4n"/><path class="uol2t9bvu"/><path class="uudzidbuk"/><path class="in7ha9bup"/></g>`,
		"fallback": "withicons-retro:ferris-wheel",
	});
}

export default Component;
