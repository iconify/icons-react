import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/p/pwmf7ebxr.css';
import '../../css/y/y9_qmotbr.css';
import '../../css/a/ab7hhxbzk.css';
import '../../css/y/yw8tnzvry.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="pwmf7ebxr wm-k"/><path class="wm-shadow y9_qmotbr"/><path class="ab7hhxbzk wm-k"/><path class="wm-a yw8tnzvry"/></g>`,
		"fallback": "withicons:webhook-engrave",
	});
}

export default Component;
